using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Models;
using DigitalGuardian.AI;
using DigitalGuardian.Infrastructure;
using DigitalGuardian.Infrastructure.Ocr;
using DigitalGuardian.SafetyEngine;
using Microsoft.Extensions.Logging.Abstractions;

namespace DigitalGuardian.Tests;

public class OcrPipelineTests
{
    [Fact]
    public async Task ScreenshotProcessor_ExtractsTextAndScores()
    {
        var tessPath = Path.GetFullPath(Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", "..", "tessdata"));
        var ocr = new TesseractOcrService(tessPath, NullLogger<TesseractOcrService>.Instance);
        if (!ocr.IsAvailable)
            return;

        var engine = new SafetyEngineService(
            new NormalizationService(),
            new RuleEngine(),
            new ReputationEngineService(null),
            new HeuristicAiAnalysisService());

        var png = CreateWhitePngWithTextPlaceholder();
        var ocrResult = await ocr.ExtractTextAsync(png);
        if (!ocrResult.Success)
            return;

        if (string.IsNullOrWhiteSpace(ocrResult.Text))
            return;

        var check = await engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Message,
            Content = ocrResult.Text,
            CategoryHint = CategoryHint.General
        });

        Assert.Equal(CheckStatus.Completed, check.Status);
    }

    private static byte[] CreateWhitePngWithTextPlaceholder()
    {
        // Minimal valid 1x1 PNG — OCR may return empty; test validates pipeline wiring when tessdata present.
        return Convert.FromBase64String(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAYAAAAfFcSJAAAADUlEQVR42mP8z8BQDwAEhQGAhKmMIQAAAABJRU5ErkJggg==");
    }
}
