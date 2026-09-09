using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using Npgsql;

namespace DigitalGuardian.Infrastructure;

/// <summary>Purges expired anonymous check results from Postgres (24h retention).</summary>
public sealed class CheckRetentionHostedService : BackgroundService
{
    private readonly string _connectionString;
    private readonly ILogger<CheckRetentionHostedService> _logger;

    public CheckRetentionHostedService(IConfiguration configuration, ILogger<CheckRetentionHostedService> logger)
    {
        _connectionString = configuration.GetConnectionString("Postgres")
            ?? throw new InvalidOperationException("Postgres connection string required for retention service.");
        _logger = logger;
    }

    protected override async Task ExecuteAsync(CancellationToken stoppingToken)
    {
        await PurgeExpiredAsync(stoppingToken);

        using var timer = new PeriodicTimer(TimeSpan.FromHours(1));
        while (await timer.WaitForNextTickAsync(stoppingToken))
            await PurgeExpiredAsync(stoppingToken);
    }

    private async Task PurgeExpiredAsync(CancellationToken cancellationToken)
    {
        try
        {
            await using var conn = new NpgsqlConnection(_connectionString);
            await conn.OpenAsync(cancellationToken);

            await using var cmd = new NpgsqlCommand("DELETE FROM checks WHERE expires_at IS NOT NULL AND expires_at <= NOW()", conn);
            var deleted = await cmd.ExecuteNonQueryAsync(cancellationToken);
            if (deleted > 0)
                _logger.LogInformation("Purged {Count} expired check records.", deleted);
        }
        catch (Exception ex)
        {
            _logger.LogWarning(ex, "Check retention purge failed.");
        }
    }
}
