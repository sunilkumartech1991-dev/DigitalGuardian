using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using Npgsql;

namespace DigitalGuardian.Infrastructure;

public sealed class PostgresUserRepository : IUserRepository
{
    private readonly string _connectionString;

    public PostgresUserRepository(string connectionString) =>
        _connectionString = connectionString;

    public async Task<User> GetOrCreateByPhoneAsync(string phoneE164, CancellationToken cancellationToken = default)
    {
        const string selectSql = """
            SELECT id, phone, tier, locale, created_at
            FROM users
            WHERE phone = @phone AND deleted_at IS NULL
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);

        await using (var select = new NpgsqlCommand(selectSql, conn))
        {
            select.Parameters.AddWithValue("phone", phoneE164);
            await using var reader = await select.ExecuteReaderAsync(cancellationToken);
            if (await reader.ReadAsync(cancellationToken))
                return Map(reader);
        }

        const string insertSql = """
            INSERT INTO users (phone, tier, locale)
            VALUES (@phone, 'free', 'en')
            ON CONFLICT (phone) DO UPDATE SET phone = EXCLUDED.phone
            RETURNING id, phone, tier, locale, created_at
            """;

        await using var insert = new NpgsqlCommand(insertSql, conn);
        insert.Parameters.AddWithValue("phone", phoneE164);
        await using var inserted = await insert.ExecuteReaderAsync(cancellationToken);
        if (!await inserted.ReadAsync(cancellationToken))
            throw new InvalidOperationException("Failed to create user.");

        return Map(inserted);
    }

    public async Task<User?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default)
    {
        const string sql = """
            SELECT id, phone, tier, locale, created_at
            FROM users
            WHERE id = @id AND deleted_at IS NULL
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("id", id);
        await using var reader = await cmd.ExecuteReaderAsync(cancellationToken);
        return await reader.ReadAsync(cancellationToken) ? Map(reader) : null;
    }

    public async Task DeleteAsync(Guid id, CancellationToken cancellationToken = default)
    {
        const string sql = "UPDATE users SET deleted_at = NOW() WHERE id = @id";
        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("id", id);
        await cmd.ExecuteNonQueryAsync(cancellationToken);
    }

    private static User Map(NpgsqlDataReader reader) => new(
        reader.GetGuid(0),
        reader.GetString(1),
        reader.GetString(2),
        reader.GetString(3),
        reader.GetFieldValue<DateTimeOffset>(4));
}
