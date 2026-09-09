using DigitalGuardian.Core.Interfaces;
using Npgsql;

namespace DigitalGuardian.Infrastructure;

public sealed class PostgresDeviceTokenStore : IDeviceTokenStore
{
    private readonly string _connectionString;

    public PostgresDeviceTokenStore(string connectionString) =>
        _connectionString = connectionString;

    public async Task SaveFcmTokenAsync(Guid userId, string token, CancellationToken cancellationToken = default)
    {
        const string sql = """
            INSERT INTO devices (user_id, platform, push_token, updated_at)
            VALUES (@userId, 'android', @token, NOW())
            ON CONFLICT (user_id, platform) DO UPDATE
            SET push_token = EXCLUDED.push_token,
                updated_at = NOW()
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("userId", userId);
        cmd.Parameters.AddWithValue("token", token);
        await cmd.ExecuteNonQueryAsync(cancellationToken);
    }

    public async Task<string?> GetFcmTokenAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        const string sql = """
            SELECT push_token
            FROM devices
            WHERE user_id = @userId AND platform = 'android'
            ORDER BY updated_at DESC
            LIMIT 1
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("userId", userId);
        var result = await cmd.ExecuteScalarAsync(cancellationToken);
        return result as string;
    }
}
