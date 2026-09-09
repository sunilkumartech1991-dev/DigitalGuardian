using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using DigitalGuardian.Core;
using DigitalGuardian.Infrastructure.Auth;

namespace DigitalGuardian.Infrastructure;

public sealed class InMemoryCheckRepository : ICheckRepository
{
    private readonly Dictionary<Guid, (CheckResult Result, CheckRequest Request, Guid? UserId)> _store = new();

    public Task SaveAsync(CheckResult result, CheckRequest request, Guid? userId, string? clientIpHash = null, CancellationToken cancellationToken = default)
    {
        _store[result.Id] = (result, request, userId);
        return Task.CompletedTask;
    }

    public Task<CheckResult?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        return Task.FromResult(_store.TryGetValue(id, out var entry) ? entry.Result : null);
    }

    public Task<IReadOnlyList<CheckResult>> ListByUserIdAsync(Guid userId, int limit, int offset, CancellationToken cancellationToken = default)
    {
        var items = _store.Values
            .Where(e => e.UserId == userId)
            .OrderByDescending(e => e.Result.CreatedAt)
            .Skip(offset)
            .Take(limit)
            .Select(e => e.Result)
            .ToList();
        return Task.FromResult<IReadOnlyList<CheckResult>>(items);
    }
}

public sealed class InMemoryUserRepository : IUserRepository
{
    private readonly Dictionary<string, User> _byPhone = new();
    private readonly Dictionary<Guid, User> _byId = new();

    public Task<User> GetOrCreateByPhoneAsync(string phoneE164, CancellationToken cancellationToken = default)
    {
        if (_byPhone.TryGetValue(phoneE164, out var existing))
            return Task.FromResult(existing);

        var user = new User(Guid.NewGuid(), phoneE164, "free", "en", DateTimeOffset.UtcNow);
        _byPhone[phoneE164] = user;
        _byId[user.Id] = user;
        return Task.FromResult(user);
    }

    public Task<User?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default) =>
        Task.FromResult(_byId.TryGetValue(id, out var user) ? user : null);

    public Task DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        if (_byId.TryGetValue(id, out var user))
        {
            _byId.Remove(id);
            _byPhone.Remove(user.Phone);
        }
        return Task.CompletedTask;
    }
}

public sealed class InMemoryFeedbackRepository : IFeedbackRepository
{
    private readonly List<(Guid CheckId, FeedbackRequest Feedback)> _items = [];

    public Task SaveAsync(Guid checkId, FeedbackRequest feedback, CancellationToken cancellationToken = default)
    {
        _items.Add((checkId, feedback));
        return Task.CompletedTask;
    }
}

public sealed class InMemoryRateLimitService : IRateLimitService
{
    private readonly Dictionary<string, (int Count, DateOnly Date)> _anonymousDaily = new();
    private readonly Dictionary<string, (int Count, int Month)> _monthly = new();

    public Task<bool> IsAllowedAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default)
    {
        var limit = ResolveLimit(clientKey, isAuthenticated);

        if (isAuthenticated)
        {
            var month = DateTime.UtcNow.Month;
            if (_monthly.TryGetValue(clientKey, out var usage) && usage.Month == month)
                return Task.FromResult(usage.Count < limit);
            return Task.FromResult(true);
        }

        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        if (_anonymousDaily.TryGetValue(clientKey, out var daily) && daily.Date == today)
            return Task.FromResult(daily.Count < limit);
        return Task.FromResult(true);
    }

    public Task RecordUsageAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default)
    {
        if (isAuthenticated)
        {
            var month = DateTime.UtcNow.Month;
            if (_monthly.TryGetValue(clientKey, out var usage) && usage.Month == month)
                _monthly[clientKey] = (usage.Count + 1, month);
            else
                _monthly[clientKey] = (1, month);
        }
        else
        {
            var today = DateOnly.FromDateTime(DateTime.UtcNow);
            if (_anonymousDaily.TryGetValue(clientKey, out var daily) && daily.Date == today)
                _anonymousDaily[clientKey] = (daily.Count + 1, today);
            else
                _anonymousDaily[clientKey] = (1, today);
        }

        return Task.CompletedTask;
    }

    public Task<int> GetUsageAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default)
    {
        if (isAuthenticated)
        {
            var month = DateTime.UtcNow.Month;
            if (_monthly.TryGetValue(clientKey, out var usage) && usage.Month == month)
                return Task.FromResult(usage.Count);
            return Task.FromResult(0);
        }

        var today = DateOnly.FromDateTime(DateTime.UtcNow);
        if (_anonymousDaily.TryGetValue(clientKey, out var daily) && daily.Date == today)
            return Task.FromResult(daily.Count);
        return Task.FromResult(0);
    }

    private static int ResolveLimit(string clientKey, bool isAuthenticated)
    {
        if (clientKey.StartsWith("contact:", StringComparison.Ordinal))
            return RateLimits.ContactDaily;
        return isAuthenticated ? RateLimits.AuthenticatedMonthly : RateLimits.AnonymousDaily;
    }
}

public sealed class StubReputationEngine : IReputationEngine
{
    private static readonly HashSet<string> KnownBadDomains =
    [
        "rb1-verify.com",
        "rb1-verify-account.in",
        "cbi-investigation.in",
        "secure-upi-pay.net",
        "paytm-kyc-update.in",
        "paytm-wallet-kyc.com",
        "paytm-kyc-update",
        "sbi-secure-login.net",
        "icici-secure-kyc.net",
        "indiapost-gov.in",
        "dhl-india-pay",
        "bluedart-reschedule.in",
        "tcs-careers-verify.com",
        "flipkart-refund"
    ];

    private static readonly string[] KnownBadVpaKeywords = ["lottery", "prize", "refund", "verify-account", "govt", "cyber"];

    public Task<int> GetReputationBoostAsync(NormalizedInput input, CancellationToken cancellationToken = default)
    {
        var boost = 0;

        foreach (var url in input.ExtractedUrls)
        {
            if (KnownBadDomains.Any(d => url.Contains(d, StringComparison.OrdinalIgnoreCase)))
                boost = Math.Max(boost, 50);
        }

        if (input.CheckType == Core.Enums.CheckType.Payment && input.Text.Contains("upi:", StringComparison.OrdinalIgnoreCase))
        {
            var vpa = input.Text.Split('\n').FirstOrDefault(l => l.StartsWith("UPI:", StringComparison.OrdinalIgnoreCase)) ?? "";
            if (KnownBadVpaKeywords.Any(k => vpa.Contains(k, StringComparison.OrdinalIgnoreCase)))
                boost = Math.Max(boost, 35);
        }

        return Task.FromResult(boost);
    }
}

public sealed class InMemoryVisitorStatsService : IVisitorStatsService
{
    private readonly object _lock = new();
    private readonly string? _persistPath;
    private long _visitorCount;
    private long _checksCompleted;
    private readonly HashSet<string> _sessions = new(StringComparer.Ordinal);

    public InMemoryVisitorStatsService(long seedVisitors = 0, long seedChecks = 0, string? persistPath = null)
    {
        _persistPath = persistPath;
        if (!LoadFromDisk())
        {
            _visitorCount = Math.Max(0, seedVisitors);
            _checksCompleted = Math.Max(0, seedChecks);
        }
    }

    public Task<VisitorStats> GetStatsAsync(CancellationToken cancellationToken = default)
    {
        lock (_lock)
            return Task.FromResult(new VisitorStats(_visitorCount, _checksCompleted));
    }

    public Task<VisitorStats> RecordVisitAsync(string sessionId, CancellationToken cancellationToken = default)
    {
        if (string.IsNullOrWhiteSpace(sessionId))
            return GetStatsAsync(cancellationToken);

        lock (_lock)
        {
            if (_sessions.Add(sessionId.Trim()))
            {
                _visitorCount++;
                PersistToDisk();
            }
            return Task.FromResult(new VisitorStats(_visitorCount, _checksCompleted));
        }
    }

    public Task RecordCheckCompletedAsync(CancellationToken cancellationToken = default)
    {
        lock (_lock)
        {
            _checksCompleted++;
            PersistToDisk();
        }
        return Task.CompletedTask;
    }

    private bool LoadFromDisk()
    {
        if (string.IsNullOrWhiteSpace(_persistPath) || !File.Exists(_persistPath))
            return false;

        try
        {
            var json = File.ReadAllText(_persistPath);
            var data = System.Text.Json.JsonSerializer.Deserialize<PersistedStats>(json);
            if (data is null) return false;

            _visitorCount = Math.Max(0, data.VisitorCount);
            _checksCompleted = Math.Max(0, data.ChecksCompleted);
            _sessions.Clear();
            foreach (var session in data.Sessions ?? [])
            {
                if (!string.IsNullOrWhiteSpace(session))
                    _sessions.Add(session.Trim());
            }
            return true;
        }
        catch
        {
            return false;
        }
    }

    private void PersistToDisk()
    {
        if (string.IsNullOrWhiteSpace(_persistPath)) return;

        try
        {
            var dir = Path.GetDirectoryName(_persistPath);
            if (!string.IsNullOrEmpty(dir))
                Directory.CreateDirectory(dir);

            var data = new PersistedStats(_visitorCount, _checksCompleted, _sessions.ToList());
            File.WriteAllText(_persistPath, System.Text.Json.JsonSerializer.Serialize(data));
        }
        catch
        {
            /* persistence is best-effort */
        }
    }

    private sealed record PersistedStats(long VisitorCount, long ChecksCompleted, List<string> Sessions);
}
