using System.Collections.Concurrent;
using DigitalGuardian.Core;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Infrastructure.Persistence;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using StackExchange.Redis;

namespace DigitalGuardian.Infrastructure;

public sealed class RedisOtpService : IOtpService
{
    private readonly IConnectionMultiplexer _redis;
    private readonly IConfiguration _config;
    private readonly ILogger<RedisOtpService> _logger;
    private readonly Msg91SmsSender? _msg91;
    private static readonly TimeSpan OtpTtl = TimeSpan.FromMinutes(5);

    public RedisOtpService(
        IConnectionMultiplexer redis,
        IConfiguration config,
        ILogger<RedisOtpService> logger,
        Msg91SmsSender? msg91 = null)
    {
        _redis = redis;
        _config = config;
        _logger = logger;
        _msg91 = msg91;
    }

    public async Task SendAsync(string phoneE164, CancellationToken cancellationToken = default)
    {
        var otp = _config.GetValue("Auth:DevMode", true)
            ? _config.GetValue("Auth:DevOtp", "123456")!
            : OtpGenerator.Generate();

        var hash = ContentHasher.HashString($"{phoneE164}:{otp}");
        var db = _redis.GetDatabase();
        await db.StringSetAsync(OtpKey(phoneE164), hash, OtpTtl);

        if (_config.GetValue("Auth:DevMode", true))
            _logger.LogInformation("Dev OTP for {Phone}: {Otp}", MaskPhone(phoneE164), otp);
        else if (_msg91 is not null)
            await _msg91.SendOtpAsync(phoneE164, otp, cancellationToken);
        else
            _logger.LogInformation("OTP sent to {Phone}", MaskPhone(phoneE164));
    }

    public async Task<bool> VerifyAsync(string phoneE164, string otp, CancellationToken cancellationToken = default)
    {
        var db = _redis.GetDatabase();
        var key = OtpKey(phoneE164);
        var stored = await db.StringGetAsync(key);
        if (stored.IsNullOrEmpty)
            return false;

        var hash = ContentHasher.HashString($"{phoneE164}:{otp}");
        if (stored != hash)
            return false;

        await db.KeyDeleteAsync(key);
        return true;
    }

    private static string OtpKey(string phone) => $"otp:{phone}";

    private static string MaskPhone(string phone) =>
        phone.Length > 4 ? new string('*', phone.Length - 4) + phone[^4..] : "****";
}

public sealed class InMemoryOtpService : IOtpService
{
    private readonly ConcurrentDictionary<string, (string Hash, DateTimeOffset Expires)> _codes = new();
    private readonly string _devOtp;

    public InMemoryOtpService(IConfiguration config) =>
        _devOtp = config.GetValue("Auth:DevOtp", "123456")!;

    public Task SendAsync(string phoneE164, CancellationToken cancellationToken = default)
    {
        var hash = ContentHasher.HashString($"{phoneE164}:{_devOtp}");
        _codes[phoneE164] = (hash, DateTimeOffset.UtcNow.AddMinutes(5));
        return Task.CompletedTask;
    }

    public Task<bool> VerifyAsync(string phoneE164, string otp, CancellationToken cancellationToken = default)
    {
        if (!_codes.TryGetValue(phoneE164, out var entry) || entry.Expires < DateTimeOffset.UtcNow)
            return Task.FromResult(false);

        var hash = ContentHasher.HashString($"{phoneE164}:{otp}");
        if (hash != entry.Hash)
            return Task.FromResult(false);

        _codes.TryRemove(phoneE164, out _);
        return Task.FromResult(true);
    }
}
