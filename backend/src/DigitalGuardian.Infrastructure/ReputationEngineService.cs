using System.Collections.Concurrent;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using DigitalGuardian.Infrastructure.Reputation;
using Npgsql;

namespace DigitalGuardian.Infrastructure;

public sealed class ReputationEngineService : IReputationEngine
{
    private readonly string? _connectionString;
    private readonly ConcurrentDictionary<string, int> _domainBoost = new(StringComparer.OrdinalIgnoreCase);
    private readonly ConcurrentDictionary<string, int> _phoneBoost = new(StringComparer.OrdinalIgnoreCase);
    private int _loaded;

    public ReputationEngineService(string? postgresConnectionString = null) =>
        _connectionString = postgresConnectionString;

    public async Task<int> GetReputationBoostAsync(NormalizedInput input, CancellationToken cancellationToken = default)
    {
        await EnsureLoadedAsync(cancellationToken);

        var boost = 0;

        foreach (var url in input.ExtractedUrls)
        {
            foreach (var (domain, domainBoost) in _domainBoost)
            {
                if (url.Contains(domain, StringComparison.OrdinalIgnoreCase))
                    boost = Math.Max(boost, domainBoost);
            }
        }

        if (input.CheckType is CheckType.Url or CheckType.Qr)
        {
            foreach (var (domain, domainBoost) in _domainBoost)
            {
                if (input.Text.Contains(domain, StringComparison.OrdinalIgnoreCase))
                    boost = Math.Max(boost, domainBoost);
            }
        }

        foreach (var phone in input.ExtractedPhones)
        {
            var normalized = NormalizePhone(phone);
            if (_phoneBoost.TryGetValue(normalized, out var phoneScore))
                boost = Math.Max(boost, phoneScore);
        }

        if (input.CheckType == CheckType.Payment && input.Text.Contains("upi:", StringComparison.OrdinalIgnoreCase))
        {
            var vpa = input.Text.Split('\n').FirstOrDefault(l => l.StartsWith("UPI:", StringComparison.OrdinalIgnoreCase)) ?? "";
            if (SuspiciousVpaKeywords.Any(k => vpa.Contains(k, StringComparison.OrdinalIgnoreCase)))
                boost = Math.Max(boost, 35);
        }

        return boost;
    }

    private async Task EnsureLoadedAsync(CancellationToken cancellationToken)
    {
        if (Interlocked.CompareExchange(ref _loaded, 1, 0) != 0)
            return;

        foreach (var seed in ReputationSeedData.Domains)
            _domainBoost[seed.Domain] = MapDomainBoost(seed.RiskLevel, seed.ReportCount);

        foreach (var seed in ReputationSeedData.Phones)
            _phoneBoost[NormalizePhone(seed.PhoneE164)] = MapPhoneBoost(seed.ReportCount);

        if (string.IsNullOrWhiteSpace(_connectionString))
            return;

        try
        {
            await ReputationSeedBootstrapper.ApplySeedsAsync(_connectionString, cancellationToken);

            await using var conn = new NpgsqlConnection(_connectionString);
            await conn.OpenAsync(cancellationToken);

            await using (var cmd = new NpgsqlCommand("SELECT domain, risk_level, report_count FROM domain_reputation", conn))
            await using (var reader = await cmd.ExecuteReaderAsync(cancellationToken))
            {
                while (await reader.ReadAsync(cancellationToken))
                {
                    var domain = reader.GetString(0);
                    var risk = reader.GetString(1);
                    var reports = reader.GetInt32(2);
                    _domainBoost[domain] = MapDomainBoost(risk, reports);
                }
            }

            await using (var cmd = new NpgsqlCommand("SELECT phone_e164, report_count FROM phone_reputation", conn))
            await using (var reader = await cmd.ExecuteReaderAsync(cancellationToken))
            {
                while (await reader.ReadAsync(cancellationToken))
                {
                    var phone = reader.GetString(0);
                    var reports = reader.GetInt32(1);
                    _phoneBoost[NormalizePhone(phone)] = MapPhoneBoost(reports);
                }
            }
        }
        catch
        {
            // Postgres unavailable — embedded seeds still apply.
        }
    }

    private static int MapDomainBoost(string riskLevel, int reportCount) =>
        riskLevel.ToLowerInvariant() switch
        {
            "critical" => 50,
            "high" => 45,
            _ => Math.Min(25 + reportCount, 40)
        };

    private static int MapPhoneBoost(int reportCount) =>
        reportCount >= 10 ? 45 : Math.Min(30 + reportCount, 40);

    private static string NormalizePhone(string raw) =>
        raw.Trim().Replace(" ", "").Replace("-", "");

    private static readonly string[] SuspiciousVpaKeywords =
        ["lottery", "prize", "refund", "verify-account", "govt", "cyber", "verify", "kyc"];
}
