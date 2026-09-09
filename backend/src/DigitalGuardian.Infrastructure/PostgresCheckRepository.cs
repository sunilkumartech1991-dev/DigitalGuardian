using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using DigitalGuardian.Infrastructure.Persistence;
using Npgsql;

namespace DigitalGuardian.Infrastructure;

public sealed class PostgresCheckRepository : ICheckRepository, IDatabaseHealthCheck
{
    private readonly string _connectionString;

    public PostgresCheckRepository(string connectionString) =>
        _connectionString = connectionString;

    public async Task SaveAsync(CheckResult result, CheckRequest request, Guid? userId, string? clientIpHash = null, CancellationToken cancellationToken = default)
    {
        const string sql = """
            INSERT INTO checks (
                id, user_id, check_type, category_hint, content_hash,
                risk_score, risk_level, scam_category, result_json, client_ip_hash, expires_at
            )
            VALUES (
                @id, @userId, @checkType, @categoryHint, @contentHash,
                @riskScore, @riskLevel, @scamCategory, @resultJson::jsonb, @clientIpHash, @expiresAt
            )
            ON CONFLICT (id) DO UPDATE SET
                result_json = EXCLUDED.result_json,
                risk_score = EXCLUDED.risk_score,
                risk_level = EXCLUDED.risk_level,
                scam_category = EXCLUDED.scam_category
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);

        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("id", result.Id);
        cmd.Parameters.AddWithValue("userId", (object?)userId ?? DBNull.Value);
        cmd.Parameters.AddWithValue("checkType", request.CheckType.ToString().ToLowerInvariant());
        cmd.Parameters.AddWithValue("categoryHint", request.CategoryHint.ToString().ToLowerInvariant());
        cmd.Parameters.AddWithValue("contentHash", ContentHasher.HashCheckRequest(request));
        cmd.Parameters.AddWithValue("riskScore", (short)result.RiskScore);
        cmd.Parameters.AddWithValue("riskLevel", result.RiskLevel.ToString().ToLowerInvariant());
        cmd.Parameters.AddWithValue("scamCategory", (object?)result.ScamCategory ?? DBNull.Value);
        cmd.Parameters.AddWithValue("resultJson", CheckResultSerializer.ToJson(result));
        cmd.Parameters.AddWithValue("clientIpHash", (object?)clientIpHash ?? DBNull.Value);
        var expiresAt = userId is null
            ? result.CreatedAt.AddHours(24)
            : result.CreatedAt.AddDays(90);
        cmd.Parameters.AddWithValue("expiresAt", expiresAt);

        await cmd.ExecuteNonQueryAsync(cancellationToken);
    }

    public async Task<CheckResult?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        const string sql = """
            SELECT result_json::text FROM checks
            WHERE id = @id AND (expires_at IS NULL OR expires_at > NOW())
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);

        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("id", id);

        var json = await cmd.ExecuteScalarAsync(cancellationToken) as string;
        return json is null ? null : CheckResultSerializer.FromJson(json);
    }

    public async Task<IReadOnlyList<CheckResult>> ListByUserIdAsync(Guid userId, int limit, int offset, CancellationToken cancellationToken = default)
    {
        const string sql = """
            SELECT result_json::text FROM checks
            WHERE user_id = @userId AND (expires_at IS NULL OR expires_at > NOW())
            ORDER BY created_at DESC
            LIMIT @limit OFFSET @offset
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("userId", userId);
        cmd.Parameters.AddWithValue("limit", limit);
        cmd.Parameters.AddWithValue("offset", offset);

        var results = new List<CheckResult>();
        await using var reader = await cmd.ExecuteReaderAsync(cancellationToken);
        while (await reader.ReadAsync(cancellationToken))
        {
            var json = reader.GetString(0);
            results.Add(CheckResultSerializer.FromJson(json));
        }

        return results;
    }

    public async Task<bool> IsHealthyAsync(CancellationToken cancellationToken = default)
    {
        try
        {
            await using var conn = new NpgsqlConnection(_connectionString);
            await conn.OpenAsync(cancellationToken);
            await using var cmd = new NpgsqlCommand("SELECT 1", conn);
            await cmd.ExecuteScalarAsync(cancellationToken);
            return true;
        }
        catch
        {
            return false;
        }
    }
}
