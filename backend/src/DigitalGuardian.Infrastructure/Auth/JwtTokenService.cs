using System.IdentityModel.Tokens.Jwt;
using System.Security.Claims;
using System.Security.Cryptography;
using System.Text;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using Microsoft.Extensions.Configuration;
using Microsoft.IdentityModel.Tokens;
using StackExchange.Redis;

namespace DigitalGuardian.Infrastructure.Auth;

public sealed class JwtTokenService : ITokenService
{
    private readonly IConfiguration _config;
    private readonly IConnectionMultiplexer? _redis;

    public JwtTokenService(IConfiguration config, IConnectionMultiplexer? redis = null)
    {
        _config = config;
        _redis = redis;
    }

    public string CreateAccessToken(User user)
    {
        var minutes = _config.GetValue("Auth:AccessTokenMinutes", 60);
        var key = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(GetSecret()));
        var creds = new SigningCredentials(key, SecurityAlgorithms.HmacSha256);

        var claims = new[]
        {
            new Claim(JwtRegisteredClaimNames.Sub, user.Id.ToString()),
            new Claim("phone", user.Phone),
            new Claim("tier", user.Tier),
            new Claim(JwtRegisteredClaimNames.Jti, Guid.NewGuid().ToString())
        };

        var token = new JwtSecurityToken(
            issuer: _config["Auth:Issuer"] ?? "digitalguardian",
            audience: _config["Auth:Audience"] ?? "digitalguardian-app",
            claims: claims,
            expires: DateTime.UtcNow.AddMinutes(minutes),
            signingCredentials: creds);

        return new JwtSecurityTokenHandler().WriteToken(token);
    }

    public int AccessTokenExpiresInSeconds() =>
        _config.GetValue("Auth:AccessTokenMinutes", 60) * 60;

    public string CreateRefreshToken() =>
        Convert.ToBase64String(RandomNumberGenerator.GetBytes(48));

    public async Task StoreRefreshTokenAsync(Guid userId, string refreshToken, CancellationToken cancellationToken = default)
    {
        if (_redis is null) return;
        var days = _config.GetValue("Auth:RefreshTokenDays", 30);
        await _redis.GetDatabase().StringSetAsync(RefreshKey(refreshToken), userId.ToString(), TimeSpan.FromDays(days));
    }

    public async Task<Guid?> ValidateRefreshTokenAsync(string refreshToken, CancellationToken cancellationToken = default)
    {
        if (_redis is null) return null;
        var value = await _redis.GetDatabase().StringGetAsync(RefreshKey(refreshToken));
        return value.IsNullOrEmpty ? null : Guid.Parse(value.ToString());
    }

    public async Task RevokeRefreshTokenAsync(string refreshToken, CancellationToken cancellationToken = default)
    {
        if (_redis is null) return;
        await _redis.GetDatabase().KeyDeleteAsync(RefreshKey(refreshToken));
    }

    private string GetSecret()
    {
        var secret = _config["Auth:JwtSecret"];
        if (string.IsNullOrWhiteSpace(secret) || secret.Length < 32)
            throw new InvalidOperationException("Auth:JwtSecret must be at least 32 characters.");
        return secret;
    }

    private static string RefreshKey(string token) => $"refresh:{token}";
}

public sealed class InMemoryTokenService : ITokenService
{
    private readonly JwtTokenService _inner;
    private readonly Dictionary<string, Guid> _refresh = new();

    public InMemoryTokenService(IConfiguration config)
    {
        _inner = new JwtTokenService(config);
    }

    public string CreateAccessToken(User user) => _inner.CreateAccessToken(user);
    public string CreateRefreshToken() => _inner.CreateRefreshToken();

    public Task StoreRefreshTokenAsync(Guid userId, string refreshToken, CancellationToken cancellationToken = default)
    {
        _refresh[refreshToken] = userId;
        return Task.CompletedTask;
    }

    public Task<Guid?> ValidateRefreshTokenAsync(string refreshToken, CancellationToken cancellationToken = default) =>
        Task.FromResult(_refresh.TryGetValue(refreshToken, out var id) ? (Guid?)id : null);

    public Task RevokeRefreshTokenAsync(string refreshToken, CancellationToken cancellationToken = default)
    {
        _refresh.Remove(refreshToken);
        return Task.CompletedTask;
    }
}
