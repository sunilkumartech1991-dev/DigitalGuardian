using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using Npgsql;

namespace DigitalGuardian.Infrastructure;

public sealed class PostgresFeedbackRepository : IFeedbackRepository
{
    private readonly string _connectionString;

    public PostgresFeedbackRepository(string connectionString) =>
        _connectionString = connectionString;

    public async Task SaveAsync(Guid checkId, FeedbackRequest feedback, CancellationToken cancellationToken = default)
    {
        const string sql = """
            INSERT INTO check_feedback (check_id, helpful, comment, reported_incorrect)
            VALUES (@checkId, @helpful, @comment, @reportedIncorrect)
            """;

        await using var conn = new NpgsqlConnection(_connectionString);
        await conn.OpenAsync(cancellationToken);

        await using var cmd = new NpgsqlCommand(sql, conn);
        cmd.Parameters.AddWithValue("checkId", checkId);
        cmd.Parameters.AddWithValue("helpful", feedback.Helpful);
        cmd.Parameters.AddWithValue("comment", (object?)feedback.Comment ?? DBNull.Value);
        cmd.Parameters.AddWithValue("reportedIncorrect", feedback.ReportedIncorrect);

        await cmd.ExecuteNonQueryAsync(cancellationToken);
    }
}
