using DigitalGuardian.Core;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using Npgsql;

namespace DigitalGuardian.Infrastructure.Family;

public sealed class PostgresFamilyService : IFamilyService
{
    private readonly string _connectionString;
    private readonly IUserRepository _users;

    public PostgresFamilyService(string connectionString, IUserRepository users)
    {
        _connectionString = connectionString;
        _users = users;
    }

    public async Task<FamilyInvite> CreateInviteAsync(
        Guid protectorUserId,
        string protectedPhoneE164,
        string relationship,
        string shareBaseUrl,
        CancellationToken cancellationToken = default)
    {
        if (!PhoneNormalizer.TryNormalize(protectedPhoneE164, out var phone))
            throw new ArgumentException("Invalid phone number.");

        var token = Guid.NewGuid().ToString("N")[..16];
        var id = Guid.NewGuid();
        var expiresAt = DateTimeOffset.UtcNow.AddDays(7);

        const string sql = """
            INSERT INTO family_invites (id, token, protector_user_id, protected_phone_e164, relationship, status, expires_at)
            VALUES (@id, @token, @protectorUserId, @phone, @relationship, 'pending', @expiresAt)
            RETURNING created_at
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("id", id);
        cmd.Parameters.AddWithValue("token", token);
        cmd.Parameters.AddWithValue("protectorUserId", protectorUserId);
        cmd.Parameters.AddWithValue("phone", phone);
        cmd.Parameters.AddWithValue("relationship", relationship.Trim());
        cmd.Parameters.AddWithValue("expiresAt", expiresAt);
        var createdAt = (DateTimeOffset)(await cmd.ExecuteScalarAsync(cancellationToken) ?? DateTimeOffset.UtcNow);

        return new FamilyInvite(id, token, protectorUserId, phone, relationship.Trim(), "pending", expiresAt, createdAt);
    }

    public async Task<FamilyInvitePreview?> GetInvitePreviewAsync(string token, CancellationToken cancellationToken = default)
    {
        var invite = await GetPendingInviteAsync(token, cancellationToken);
        if (invite is null) return null;

        var protector = await _users.GetByIdAsync(invite.ProtectorUserId, cancellationToken);
        if (protector is null) return null;

        return new FamilyInvitePreview(
            invite.Token,
            MaskPhone(protector.Phone),
            invite.Relationship,
            invite.Status,
            invite.ExpiresAt);
    }

    public async Task<FamilyContact> AcceptInviteAsync(string token, Guid protectedUserId, CancellationToken cancellationToken = default)
    {
        var invite = await GetPendingInviteAsync(token, cancellationToken)
            ?? throw new InvalidOperationException("Invite is invalid or expired.");

        var protectedUser = await _users.GetByIdAsync(protectedUserId, cancellationToken)
            ?? throw new InvalidOperationException("User not found.");

        if (protectedUser.Phone != invite.ProtectedPhoneE164)
            throw new InvalidOperationException("This invite was sent to a different phone number.");

        if (invite.ProtectorUserId == protectedUserId)
            throw new InvalidOperationException("You cannot accept your own invite.");

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var tx = await conn.BeginTransactionAsync(cancellationToken);

        const string findSql = """
            SELECT id, consent_at, alerts_enabled, created_at
            FROM family_contacts
            WHERE protector_user_id = @protectorUserId AND protected_user_id = @protectedUserId
            """;

        await using (var find = new NpgsqlCommand(findSql, conn, tx))
        {
            find.Parameters.AddWithValue("protectorUserId", invite.ProtectorUserId);
            find.Parameters.AddWithValue("protectedUserId", protectedUserId);
            await using var reader = await find.ExecuteReaderAsync(cancellationToken);
            if (await reader.ReadAsync(cancellationToken))
            {
                var existingId = reader.GetGuid(0);
                var consentAt = reader.IsDBNull(1) ? DateTimeOffset.UtcNow : reader.GetFieldValue<DateTimeOffset>(1);
                var alertsEnabled = reader.GetBoolean(2);
                var createdAt = reader.GetFieldValue<DateTimeOffset>(3);
                await reader.CloseAsync();

                const string updateSql = """
                    UPDATE family_contacts
                    SET consent_at = COALESCE(consent_at, NOW()), alerts_enabled = TRUE
                    WHERE id = @id
                    """;
                await using var update = new NpgsqlCommand(updateSql, conn, tx);
                update.Parameters.AddWithValue("id", existingId);
                await update.ExecuteNonQueryAsync(cancellationToken);

                const string acceptInviteSql = """
                    UPDATE family_invites SET status = 'accepted' WHERE token = @token
                    """;
                await using var acceptInvite = new NpgsqlCommand(acceptInviteSql, conn, tx);
                acceptInvite.Parameters.AddWithValue("token", token);
                await acceptInvite.ExecuteNonQueryAsync(cancellationToken);

                await tx.CommitAsync(cancellationToken);
                return new FamilyContact(
                    existingId,
                    invite.ProtectorUserId,
                    protectedUserId,
                    invite.Relationship,
                    consentAt,
                    alertsEnabled,
                    createdAt);
            }
        }

        var contactId = Guid.NewGuid();
        var now = DateTimeOffset.UtcNow;

        const string insertSql = """
            INSERT INTO family_contacts (id, protector_user_id, protected_user_id, relationship, consent_at, alerts_enabled)
            VALUES (@id, @protectorUserId, @protectedUserId, @relationship, @consentAt, TRUE)
            """;

        await using (var insert = new NpgsqlCommand(insertSql, conn, tx))
        {
            insert.Parameters.AddWithValue("id", contactId);
            insert.Parameters.AddWithValue("protectorUserId", invite.ProtectorUserId);
            insert.Parameters.AddWithValue("protectedUserId", protectedUserId);
            insert.Parameters.AddWithValue("relationship", invite.Relationship);
            insert.Parameters.AddWithValue("consentAt", now);
            await insert.ExecuteNonQueryAsync(cancellationToken);
        }

        const string markInviteSql = """
            UPDATE family_invites SET status = 'accepted' WHERE token = @token
            """;
        await using (var markInvite = new NpgsqlCommand(markInviteSql, conn, tx))
        {
            markInvite.Parameters.AddWithValue("token", token);
            await markInvite.ExecuteNonQueryAsync(cancellationToken);
        }

        await tx.CommitAsync(cancellationToken);

        return new FamilyContact(
            contactId,
            invite.ProtectorUserId,
            protectedUserId,
            invite.Relationship,
            now,
            true,
            now);
    }

    public async Task<IReadOnlyList<FamilyContactView>> ListContactsAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        const string sql = """
            SELECT fc.id, fc.protector_user_id, fc.protected_user_id, fc.relationship,
                   fc.alerts_enabled, fc.consent_at, fc.created_at
            FROM family_contacts fc
            WHERE fc.protector_user_id = @userId OR fc.protected_user_id = @userId
            ORDER BY fc.created_at DESC
            """;

        var views = new List<FamilyContactView>();
        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("userId", userId);
        await using var reader = await cmd.ExecuteReaderAsync(cancellationToken);

        while (await reader.ReadAsync(cancellationToken))
        {
            var id = reader.GetGuid(0);
            var protectorId = reader.GetGuid(1);
            var protectedId = reader.GetGuid(2);
            var relationship = reader.GetString(3);
            var alertsEnabled = reader.GetBoolean(4);
            var consentAt = reader.IsDBNull(5) ? (DateTimeOffset?)null : reader.GetFieldValue<DateTimeOffset>(5);
            var createdAt = reader.GetFieldValue<DateTimeOffset>(6);

            if (protectorId == userId)
            {
                var other = await _users.GetByIdAsync(protectedId, cancellationToken);
                if (other is not null)
                {
                    views.Add(new FamilyContactView(
                        id, "protector", MaskPhone(other.Phone), relationship,
                        alertsEnabled, consentAt.HasValue, createdAt));
                }
            }
            else
            {
                var other = await _users.GetByIdAsync(protectorId, cancellationToken);
                if (other is not null)
                {
                    views.Add(new FamilyContactView(
                        id, "protected", MaskPhone(other.Phone), relationship,
                        alertsEnabled, consentAt.HasValue, createdAt));
                }
            }
        }

        return views;
    }

    public async Task DeleteContactAsync(Guid userId, Guid contactId, CancellationToken cancellationToken = default)
    {
        const string sql = """
            DELETE FROM family_contacts
            WHERE id = @id AND (protector_user_id = @userId OR protected_user_id = @userId)
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("id", contactId);
        cmd.Parameters.AddWithValue("userId", userId);
        await cmd.ExecuteNonQueryAsync(cancellationToken);
    }

    public async Task<IReadOnlyList<Guid>> GetProtectorUserIdsAsync(Guid protectedUserId, CancellationToken cancellationToken = default)
    {
        const string sql = """
            SELECT protector_user_id
            FROM family_contacts
            WHERE protected_user_id = @protectedUserId
              AND consent_at IS NOT NULL
              AND alerts_enabled = TRUE
            """;

        var ids = new List<Guid>();
        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("protectedUserId", protectedUserId);
        await using var reader = await cmd.ExecuteReaderAsync(cancellationToken);
        while (await reader.ReadAsync(cancellationToken))
            ids.Add(reader.GetGuid(0));

        return ids;
    }

    private async Task<FamilyInvite?> GetPendingInviteAsync(string token, CancellationToken cancellationToken)
    {
        const string sql = """
            SELECT id, token, protector_user_id, protected_phone_e164, relationship, status, expires_at, created_at
            FROM family_invites
            WHERE token = @token AND status = 'pending' AND expires_at > NOW()
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);
        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("token", token);
        await using var reader = await cmd.ExecuteReaderAsync(cancellationToken);
        if (!await reader.ReadAsync(cancellationToken))
            return null;

        return new FamilyInvite(
            reader.GetGuid(0),
            reader.GetString(1),
            reader.GetGuid(2),
            reader.GetString(3),
            reader.GetString(4),
            reader.GetString(5),
            reader.GetFieldValue<DateTimeOffset>(6),
            reader.GetFieldValue<DateTimeOffset>(7));
    }

    private static string MaskPhone(string phone) =>
        phone.Length > 4 ? new string('*', phone.Length - 4) + phone[^4..] : "****";
}
