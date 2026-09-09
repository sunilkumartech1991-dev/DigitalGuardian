using DigitalGuardian.Infrastructure.Reputation;
using Npgsql;

namespace DigitalGuardian.Infrastructure;

public static class ReputationSeedBootstrapper
{
    public static async Task ApplySeedsAsync(string connectionString, CancellationToken cancellationToken = default)
    {
        await using var conn = new NpgsqlConnection(connectionString);
        await conn.OpenAsync(cancellationToken);

        foreach (var seed in ReputationSeedData.Domains)
        {
            const string sql = """
                INSERT INTO domain_reputation (domain, risk_level, report_count, last_seen)
                VALUES (@domain, @risk, @reports, NOW())
                ON CONFLICT (domain) DO UPDATE SET
                    risk_level = EXCLUDED.risk_level,
                    report_count = GREATEST(domain_reputation.report_count, EXCLUDED.report_count),
                    last_seen = NOW()
                """;

            await using var cmd = new NpgsqlCommand(sql, conn);
            cmd.Parameters.AddWithValue("domain", seed.Domain);
            cmd.Parameters.AddWithValue("risk", seed.RiskLevel);
            cmd.Parameters.AddWithValue("reports", seed.ReportCount);
            await cmd.ExecuteNonQueryAsync(cancellationToken);
        }

        foreach (var seed in ReputationSeedData.Phones)
        {
            const string sql = """
                INSERT INTO phone_reputation (phone_e164, report_count, scam_types, first_seen, last_seen)
                VALUES (@phone, @reports, @types, NOW(), NOW())
                ON CONFLICT (phone_e164) DO UPDATE SET
                    report_count = GREATEST(phone_reputation.report_count, EXCLUDED.report_count),
                    scam_types = EXCLUDED.scam_types,
                    last_seen = NOW()
                """;

            await using var cmd = new NpgsqlCommand(sql, conn);
            cmd.Parameters.AddWithValue("phone", seed.PhoneE164);
            cmd.Parameters.AddWithValue("reports", seed.ReportCount);
            cmd.Parameters.AddWithValue("types", seed.ScamTypes);
            await cmd.ExecuteNonQueryAsync(cancellationToken);
        }
    }
}
