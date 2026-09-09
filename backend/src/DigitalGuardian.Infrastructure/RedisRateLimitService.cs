using DigitalGuardian.Core;
using DigitalGuardian.Core.Interfaces;
using StackExchange.Redis;

namespace DigitalGuardian.Infrastructure;

public sealed class RedisRateLimitService : IRateLimitService
{
    private readonly IConnectionMultiplexer _redis;

    public RedisRateLimitService(IConnectionMultiplexer redis) => _redis = redis;

    public async Task<bool> IsAllowedAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default)
    {
        var db = _redis.GetDatabase();
        var key = BuildKey(clientKey, isAuthenticated);
        var count = (int?)await db.StringGetAsync(key) ?? 0;
        return count < ResolveLimit(clientKey, isAuthenticated);
    }

    public async Task RecordUsageAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default)
    {
        var db = _redis.GetDatabase();
        var key = BuildKey(clientKey, isAuthenticated);
        await db.StringIncrementAsync(key);

        var ttl = isAuthenticated ? TimeSpan.FromDays(32) : TimeSpan.FromDays(2);
        await db.KeyExpireAsync(key, ttl);
    }

    public async Task<int> GetUsageAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default)
    {
        var db = _redis.GetDatabase();
        var key = BuildKey(clientKey, isAuthenticated);
        return (int?)await db.StringGetAsync(key) ?? 0;
    }

    private static string BuildKey(string clientKey, bool isAuthenticated)
    {
        if (isAuthenticated)
            return $"ratelimit:auth:{clientKey}:{DateTime.UtcNow:yyyy-MM}";

        return $"ratelimit:anon:{clientKey}:{DateOnly.FromDateTime(DateTime.UtcNow):yyyy-MM-dd}";
    }

    private static int ResolveLimit(string clientKey, bool isAuthenticated)
    {
        if (clientKey.StartsWith("contact:", StringComparison.Ordinal))
            return RateLimits.ContactDaily;
        return isAuthenticated ? RateLimits.AuthenticatedMonthly : RateLimits.AnonymousDaily;
    }
}
