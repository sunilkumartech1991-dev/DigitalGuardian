using System.Security.Claims;
using System.Text;
using Microsoft.AspNetCore.Authentication.JwtBearer;
using Microsoft.IdentityModel.Tokens;
using System.IdentityModel.Tokens.Jwt;

namespace DigitalGuardian.Api.Auth;

public static class AuthSetup
{
    public static IServiceCollection AddDigitalGuardianAuth(this IServiceCollection services, IConfiguration config)
    {
        var secret = config["Auth:JwtSecret"];
        if (string.IsNullOrWhiteSpace(secret) || secret.Length < 32)
            secret = "dev-only-jwt-secret-change-before-production-min-32-chars";

        services.AddAuthentication(JwtBearerDefaults.AuthenticationScheme)
            .AddJwtBearer(options =>
            {
                options.MapInboundClaims = false;
                options.TokenValidationParameters = new TokenValidationParameters
                {
                    ValidateIssuer = true,
                    ValidateAudience = true,
                    ValidateLifetime = true,
                    ValidateIssuerSigningKey = true,
                    ValidIssuer = config["Auth:Issuer"] ?? "digitalguardian",
                    ValidAudience = config["Auth:Audience"] ?? "digitalguardian-app",
                    IssuerSigningKey = new SymmetricSecurityKey(Encoding.UTF8.GetBytes(secret)),
                    NameClaimType = JwtRegisteredClaimNames.Sub
                };
            });

        services.AddAuthorization();
        return services;
    }

    public static Guid? GetUserId(ClaimsPrincipal user)
    {
        var sub = user.FindFirstValue(JwtRegisteredClaimNames.Sub)
            ?? user.FindFirstValue(ClaimTypes.NameIdentifier);
        return Guid.TryParse(sub, out var id) ? id : null;
    }
}
