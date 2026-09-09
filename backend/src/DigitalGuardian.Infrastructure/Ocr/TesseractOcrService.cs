using DigitalGuardian.Core.Interfaces;
using Microsoft.Extensions.Logging;
using Tesseract;

namespace DigitalGuardian.Infrastructure.Ocr;

public sealed class TesseractOcrService : IOcrService
{
    private readonly string _tessDataPath;
    private readonly ILogger<TesseractOcrService> _logger;

    public TesseractOcrService(string tessDataPath, ILogger<TesseractOcrService> logger)
    {
        _tessDataPath = tessDataPath;
        _logger = logger;
    }

    public bool IsAvailable =>
        Directory.Exists(_tessDataPath) &&
        File.Exists(Path.Combine(_tessDataPath, "eng.traineddata"));

    public Task<OcrResult> ExtractTextAsync(ReadOnlyMemory<byte> imageBytes, CancellationToken cancellationToken = default)
    {
        if (!IsAvailable)
        {
            return Task.FromResult(new OcrResult(
                "",
                Success: false,
                ErrorMessage: "OCR is not configured. Run scripts/download-tessdata.ps1 and restart the API."));
        }

        return Task.Run(() =>
        {
            cancellationToken.ThrowIfCancellationRequested();
            try
            {
                using var engine = new TesseractEngine(_tessDataPath, "eng", EngineMode.Default);
                using var image = Pix.LoadFromMemory(imageBytes.Span.ToArray());
                using var page = engine.Process(image);
                var text = page.GetText()?.Trim() ?? "";

                if (text.Length < 3)
                {
                    return new OcrResult(
                        text,
                        Success: false,
                        ErrorMessage: "Could not read enough text from the image. Try a clearer screenshot or paste the text manually.");
                }

                return new OcrResult(text, Success: true);
            }
            catch (Exception ex)
            {
                _logger.LogWarning(ex, "OCR extraction failed");
                return new OcrResult("", Success: false, ErrorMessage: "Failed to read text from the image.");
            }
        }, cancellationToken);
    }
}

public sealed class UnavailableOcrService : IOcrService
{
    public bool IsAvailable => false;

    public Task<OcrResult> ExtractTextAsync(ReadOnlyMemory<byte> imageBytes, CancellationToken cancellationToken = default) =>
        Task.FromResult(new OcrResult(
            "",
            Success: false,
            ErrorMessage: "OCR is not configured. Run scripts/download-tessdata.ps1 and restart the API."));
}
