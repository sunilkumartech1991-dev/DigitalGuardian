using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace DigitalGuardian.Infrastructure.Ocr;

public sealed class ScreenshotCheckProcessor
{
    private readonly IServiceScopeFactory _scopeFactory;
    private readonly ILogger<ScreenshotCheckProcessor> _logger;

    public ScreenshotCheckProcessor(IServiceScopeFactory scopeFactory, ILogger<ScreenshotCheckProcessor> logger)
    {
        _scopeFactory = scopeFactory;
        _logger = logger;
    }

    public void Enqueue(ScreenshotJob job) =>
        _ = Task.Run(async () =>
        {
            try
            {
                await ProcessAsync(job, CancellationToken.None);
            }
            catch (Exception ex)
            {
                _logger.LogError(ex, "Screenshot check {CheckId} failed unexpectedly", job.CheckId);
            }
        });

    public async Task ProcessAsync(ScreenshotJob job, CancellationToken cancellationToken)
    {
        await using var scope = _scopeFactory.CreateAsyncScope();
        var ocr = scope.ServiceProvider.GetRequiredService<IOcrService>();
        var engine = scope.ServiceProvider.GetRequiredService<ISafetyEngine>();
        var repository = scope.ServiceProvider.GetRequiredService<ICheckRepository>();

        var request = job.Request;
        string? extractedText = request.Content;

        if (job.ImageBytes is { Length: > 0 })
        {
            var ocrResult = await ocr.ExtractTextAsync(job.ImageBytes, cancellationToken);
            if (!ocrResult.Success)
            {
                await repository.SaveAsync(BuildFailed(job, ocrResult.ErrorMessage ?? "OCR failed."), request, userId: null, job.ClientIpHash, cancellationToken);
                await scope.ServiceProvider.GetRequiredService<IVisitorStatsService>().RecordCheckCompletedAsync(cancellationToken);
                return;
            }

            extractedText = ocrResult.Text;
            request = request with { Content = extractedText };
        }

        if (string.IsNullOrWhiteSpace(extractedText) || extractedText.Trim().Length < 3)
        {
            await repository.SaveAsync(
                BuildFailed(job, "No readable text found. Upload a clearer image or paste the text."),
                request,
                userId: null,
                job.ClientIpHash,
                cancellationToken);
            await scope.ServiceProvider.GetRequiredService<IVisitorStatsService>().RecordCheckCompletedAsync(cancellationToken);
            return;
        }

        var analyzed = await engine.AnalyzeAsync(request, cancellationToken);
        analyzed = analyzed with
        {
            Id = job.CheckId,
            Status = CheckStatus.Completed,
            ShareUrl = job.ShareBaseUrl,
            ExtractedText = extractedText.Trim(),
            StatusMessage = "Screenshot text extracted and analyzed."
        };

        await repository.SaveAsync(analyzed, request, job.UserId, job.ClientIpHash, cancellationToken);

        if (job.UserId.HasValue)
        {
            var familyAlerts = scope.ServiceProvider.GetRequiredService<IFamilyAlertDispatcher>();
            await familyAlerts.DispatchHighRiskAlertsAsync(job.UserId.Value, analyzed, request.CheckType, cancellationToken);
        }

        var visitorStats = scope.ServiceProvider.GetRequiredService<IVisitorStatsService>();
        await visitorStats.RecordCheckCompletedAsync(cancellationToken);
    }

    private static CheckResult BuildFailed(ScreenshotJob job, string message) => new()
    {
        Id = job.CheckId,
        Status = CheckStatus.Failed,
        RiskScore = 0,
        RiskLevel = RiskLevel.Low,
        ConfidenceNote = message,
        StatusMessage = message,
        ShareUrl = job.ShareBaseUrl,
        CreatedAt = DateTimeOffset.UtcNow
    };
}

public sealed record ScreenshotJob(
    Guid CheckId,
    CheckRequest Request,
    byte[]? ImageBytes,
    string ShareBaseUrl,
    string? ClientIpHash,
    Guid? UserId);
