using DigitalGuardian.AI;
using DigitalGuardian.Api.Auth;
using DigitalGuardian.Api.Contact;
using DigitalGuardian.Api.Devices;
using DigitalGuardian.Api.Family;
using DigitalGuardian.Core;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using DigitalGuardian.Infrastructure;
using DigitalGuardian.Infrastructure.Ocr;
using DigitalGuardian.Infrastructure.Persistence;
using DigitalGuardian.SafetyEngine;
using Microsoft.AspNetCore.Http.Features;
using System.Security.Claims;

var builder = WebApplication.CreateBuilder(args);

builder.Services.AddProblemDetails();
builder.Services.Configure<FormOptions>(options =>
{
    options.MultipartBodyLengthLimit = 5 * 1024 * 1024;
});

builder.Services.AddSingleton<INormalizationService, NormalizationService>();
builder.Services.AddSingleton<IRuleEngine, RuleEngine>();
builder.Services.AddDigitalGuardianAi(builder.Configuration);
builder.Services.AddSingleton<ISafetyEngine, SafetyEngineService>();
builder.Services.AddDigitalGuardianInfrastructure(builder.Configuration, builder.Environment);
builder.Services.AddDigitalGuardianAuth(builder.Configuration);
builder.Services.AddSingleton<IVisitorStatsService>(sp =>
{
    var env = sp.GetRequiredService<IWebHostEnvironment>();
    var config = sp.GetRequiredService<IConfiguration>();
    var seedVisitors = config.GetValue("VisitorStats:SeedVisitors", 0L);
    var seedChecks = config.GetValue("VisitorStats:SeedChecks", 0L);
    var persistPath = Path.Combine(env.ContentRootPath, "data", "visitor-stats.json");
    return new InMemoryVisitorStatsService(seedVisitors, seedChecks, persistPath);
});

var allowedOrigins = builder.Configuration.GetSection("Cors:AllowedOrigins").Get<string[]>()
    ?? ["http://localhost:3000"];

builder.Services.AddCors(options =>
{
    options.AddPolicy("Web", policy =>
        policy.WithOrigins(allowedOrigins)
              .AllowAnyHeader()
              .AllowAnyMethod());
});

var app = builder.Build();

app.UseExceptionHandler();
app.UseCors("Web");
app.UseAuthentication();
app.UseAuthorization();

app.MapGet("/api/v1/health", async (IServiceProvider sp, IConfiguration config, IOcrService ocr, CancellationToken ct) =>
{
    var storage = string.IsNullOrWhiteSpace(config.GetConnectionString("Postgres")) ? "memory" : "postgres";
    var rateLimit = string.IsNullOrWhiteSpace(config.GetConnectionString("Redis")) ? "memory" : "redis";
    var databaseHealthy = true;

    var dbHealth = sp.GetService<IDatabaseHealthCheck>();
    if (dbHealth is not null)
        databaseHealthy = await dbHealth.IsHealthyAsync(ct);

    return Results.Ok(new
    {
        status = databaseHealthy ? "healthy" : "degraded",
        phase = "2",
        auth = "otp+jwt",
        storage,
        rate_limit = rateLimit,
        database = databaseHealthy,
        ocr = ocr.IsAvailable
    });
});

app.MapGet("/api/v1/public/stats", async (IVisitorStatsService stats, CancellationToken ct) =>
{
    var s = await stats.GetStatsAsync(ct);
    return Results.Ok(new { visitor_count = s.VisitorCount, checks_completed = s.ChecksCompleted });
});

app.MapPost("/api/v1/public/stats/visit", async (VisitDto dto, IVisitorStatsService stats, CancellationToken ct) =>
{
    var s = await stats.RecordVisitAsync(dto.SessionId ?? "", ct);
    return Results.Ok(new { visitor_count = s.VisitorCount, checks_completed = s.ChecksCompleted });
});

app.MapPost("/api/v1/public/checks", async (
    HttpContext http,
    ISafetyEngine engine,
    ICheckRepository repository,
    IRateLimitService rateLimit,
    IVisitorStatsService visitorStats,
    ScreenshotCheckProcessor screenshotProcessor,
    CancellationToken ct) =>
{
    if (http.Request.HasFormContentType)
        return await HandleScreenshotUploadAsync(http, repository, rateLimit, screenshotProcessor, userId: null, authenticated: false, ct);

    var dto = await http.Request.ReadFromJsonAsync<PublicCheckDto>(ct);
    if (dto is null)
        return Results.BadRequest(new { code = "INVALID_REQUEST", message = "Invalid JSON body." });

    return await HandleJsonCheckAsync(dto, http, engine, repository, rateLimit, visitorStats, userId: null, authenticated: false, familyAlerts: null, ct);
});

app.MapPost("/api/v1/checks", async (
    HttpContext http,
    ClaimsPrincipal principal,
    ISafetyEngine engine,
    ICheckRepository repository,
    IRateLimitService rateLimit,
    IVisitorStatsService visitorStats,
    ScreenshotCheckProcessor screenshotProcessor,
    IFamilyAlertDispatcher familyAlerts,
    CancellationToken ct) =>
{
    var userId = AuthSetup.GetUserId(principal);
    if (userId is null) return Results.Unauthorized();

    if (http.Request.HasFormContentType)
        return await HandleScreenshotUploadAsync(http, repository, rateLimit, screenshotProcessor, userId, authenticated: true, ct);

    var dto = await http.Request.ReadFromJsonAsync<PublicCheckDto>(ct);
    if (dto is null)
        return Results.BadRequest(new { code = "INVALID_REQUEST", message = "Invalid JSON body." });

    return await HandleJsonCheckAsync(dto, http, engine, repository, rateLimit, visitorStats, userId, authenticated: true, familyAlerts, ct);
}).RequireAuthorization();

app.MapGet("/api/v1/checks", async (
    ClaimsPrincipal principal,
    ICheckRepository repository,
    int? limit,
    int? offset,
    CancellationToken ct) =>
{
    var userId = AuthSetup.GetUserId(principal);
    if (userId is null) return Results.Unauthorized();

    var take = Math.Clamp(limit ?? 10, 1, 100);
    var skip = Math.Max(offset ?? 0, 0);
    var items = await repository.ListByUserIdAsync(userId.Value, take, skip, ct);
    return Results.Ok(new { items = items.Select(ToResponse), limit = take, offset = skip });
}).RequireAuthorization();

app.MapAuthEndpoints();
app.MapDeviceEndpoints();
app.MapFamilyEndpoints();
app.MapContactEndpoints();

app.MapGet("/api/v1/checks/{id:guid}", async (Guid id, ICheckRepository repository, CancellationToken ct) =>
{
    var result = await repository.GetByIdAsync(id, ct);
    return result is null ? Results.NotFound() : Results.Ok(ToResponse(result));
});

app.MapPost("/api/v1/checks/{id:guid}/feedback", async (
    Guid id,
    FeedbackRequest feedback,
    ICheckRepository repository,
    IFeedbackRepository feedbackRepository,
    CancellationToken ct) =>
{
    var result = await repository.GetByIdAsync(id, ct);
    if (result is null) return Results.NotFound();

    await feedbackRepository.SaveAsync(id, feedback, ct);
    return Results.NoContent();
});

app.Run();

static async Task<IResult> HandleJsonCheckAsync(
    PublicCheckDto dto,
    HttpContext http,
    ISafetyEngine engine,
    ICheckRepository repository,
    IRateLimitService rateLimit,
    IVisitorStatsService visitorStats,
    Guid? userId,
    bool authenticated,
    IFamilyAlertDispatcher? familyAlerts,
    CancellationToken ct)
{
    var clientKey = authenticated && userId.HasValue
        ? userId.Value.ToString()
        : http.Connection.RemoteIpAddress?.ToString() ?? "unknown";
    if (!await rateLimit.IsAllowedAsync(clientKey, authenticated, ct))
        return Results.Json(new { code = "RATE_LIMIT_EXCEEDED", message = $"You have used your {(authenticated ? RateLimits.AuthenticatedMonthly : RateLimits.AnonymousDaily)} free checks {(authenticated ? "this month" : "today")}." }, statusCode: 429);

    var request = dto.ToRequest();
    if (request is null)
        return Results.BadRequest(new { code = "INVALID_REQUEST", message = "Invalid check type." });
    if (!IsValid(request))
        return Results.BadRequest(new { code = "INVALID_REQUEST", message = "Invalid check request." });

    var result = await engine.AnalyzeAsync(request, ct);
    var shareUrl = $"{dto.ShareBaseUrl?.TrimEnd('/')}/check/result/{result.Id}";

    if (request.CheckType == CheckType.Screenshot && !string.IsNullOrWhiteSpace(request.Content))
        result = result with { ExtractedText = request.Content.Trim(), StatusMessage = "Text analyzed (pasted)." };

    result = result with { ShareUrl = shareUrl };
    var clientIpHash = ContentHasher.HashString(http.Connection.RemoteIpAddress?.ToString() ?? "unknown");
    await repository.SaveAsync(result, request, userId, clientIpHash, ct);
    await rateLimit.RecordUsageAsync(clientKey, authenticated, ct);
    await visitorStats.RecordCheckCompletedAsync(ct);

    if (userId.HasValue && familyAlerts is not null && result.Status == CheckStatus.Completed)
        await familyAlerts.DispatchHighRiskAlertsAsync(userId.Value, result, request.CheckType, ct);

    return Results.Created($"/api/v1/checks/{result.Id}", ToResponse(result));
}

static async Task<IResult> HandleScreenshotUploadAsync(
    HttpContext http,
    ICheckRepository repository,
    IRateLimitService rateLimit,
    ScreenshotCheckProcessor screenshotProcessor,
    Guid? userId,
    bool authenticated,
    CancellationToken ct)
{
    var clientKey = authenticated && userId.HasValue
        ? userId.Value.ToString()
        : http.Connection.RemoteIpAddress?.ToString() ?? "unknown";
    if (!await rateLimit.IsAllowedAsync(clientKey, authenticated, ct))
        return Results.Json(new { code = "RATE_LIMIT_EXCEEDED", message = $"You have used your {(authenticated ? RateLimits.AuthenticatedMonthly : RateLimits.AnonymousDaily)} free checks {(authenticated ? "this month" : "today")}." }, statusCode: 429);

    var form = await http.Request.ReadFormAsync(ct);
    var file = form.Files.GetFile("image") ?? form.Files.FirstOrDefault();
    if (file is null || file.Length == 0)
        return Results.BadRequest(new { code = "INVALID_REQUEST", message = "Image file is required." });

    if (file.Length > 5 * 1024 * 1024)
        return Results.BadRequest(new { code = "INVALID_REQUEST", message = "Image must be 5 MB or smaller." });

    var contentType = file.ContentType?.ToLowerInvariant() ?? "";
    if (!contentType.StartsWith("image/", StringComparison.Ordinal))
        return Results.BadRequest(new { code = "INVALID_REQUEST", message = "Only image uploads are supported." });

    await using var stream = file.OpenReadStream();
    using var ms = new MemoryStream();
    await stream.CopyToAsync(ms, ct);
    var imageBytes = ms.ToArray();

    var shareBase = form["shareBaseUrl"].ToString();
    if (string.IsNullOrWhiteSpace(shareBase))
        shareBase = "http://localhost:3000";

    var request = new CheckRequest
    {
        CheckType = CheckType.Screenshot,
        CategoryHint = CategoryHintMapper.Parse(form["categoryHint"].ToString()),
        Locale = string.IsNullOrWhiteSpace(form["locale"].ToString()) ? "en" : form["locale"].ToString()!
    };

    var checkId = Guid.NewGuid();
    var shareUrl = $"{shareBase.TrimEnd('/')}/check/result/{checkId}";
    var processing = new CheckResult
    {
        Id = checkId,
        Status = CheckStatus.Processing,
        RiskScore = 0,
        RiskLevel = RiskLevel.Low,
        ConfidenceNote = "Extracting text from your screenshot…",
        StatusMessage = "Processing screenshot",
        ShareUrl = shareUrl,
        CreatedAt = DateTimeOffset.UtcNow
    };

    var clientIpHash = ContentHasher.HashString(clientKey);
    await repository.SaveAsync(processing, request, userId, clientIpHash, ct);
    await rateLimit.RecordUsageAsync(clientKey, authenticated, ct);

    screenshotProcessor.Enqueue(new ScreenshotJob(checkId, request, imageBytes, shareUrl, clientIpHash, userId));

    return Results.Accepted($"/api/v1/checks/{checkId}", ToResponse(processing));
}

static bool IsValid(CheckRequest request) =>
    request.CheckType switch
    {
        CheckType.Message or CheckType.Url or CheckType.Screenshot =>
            !string.IsNullOrWhiteSpace(request.Content) && request.Content.Length >= 3,
        CheckType.Payment => request.Payment?.UpiId is not null,
        CheckType.Phone => !string.IsNullOrWhiteSpace(request.Content),
        CheckType.Qr => !string.IsNullOrWhiteSpace(request.Content) && request.Content.Length >= 3,
        _ => !string.IsNullOrWhiteSpace(request.Content)
    };

static object ToResponse(CheckResult result) => new
{
    id = result.Id,
    status = result.Status.ToString().ToLowerInvariant(),
    risk_score = result.RiskScore,
    risk_level = result.RiskLevel.ToString().ToLowerInvariant(),
    scam_category = result.ScamCategory,
    detected_signals = result.DetectedSignals,
    do_not = result.DoNot,
    recommended_actions = result.RecommendedActions,
    confidence_note = result.ConfidenceNote,
    reporting_links = result.ReportingLinks.Select(l => new { label = l.Label, url = l.Url }),
    share_url = result.ShareUrl,
    extracted_text = result.ExtractedText,
    status_message = result.StatusMessage,
    created_at = result.CreatedAt
};

internal static class CategoryHintMapper
{
    public static CategoryHint Parse(string? hint) => hint?.ToLowerInvariant() switch
    {
        "whatsapp_sms" => CategoryHint.WhatsappSms,
        "government_impersonation" => CategoryHint.GovernmentImpersonation,
        "investment" => CategoryHint.Investment,
        "job" => CategoryHint.Job,
        "upi_payment" => CategoryHint.UpiPayment,
        _ => CategoryHint.General
    };
}

internal sealed record VisitDto(string? SessionId);

internal sealed record PublicCheckDto(
    string CheckType,
    string? Content,
    string? CategoryHint,
    string? Locale,
    PaymentDto? Payment,
    string? ShareBaseUrl)
{
    public CheckRequest? ToRequest()
    {
        if (!Enum.TryParse<CheckType>(CheckType, ignoreCase: true, out var checkType))
            return null;

        return new CheckRequest
        {
            CheckType = checkType,
            Content = Content,
            CategoryHint = CategoryHintMapper.Parse(CategoryHint),
            Locale = Locale ?? "en",
            Payment = Payment?.ToContext()
        };
    }
}

internal sealed record PaymentDto(string? UpiId, decimal? Amount, string? Currency, string? Context)
{
    public PaymentContext ToContext() => new()
    {
        UpiId = UpiId,
        Amount = Amount,
        Currency = Currency ?? "INR",
        Context = Context
    };
}

public partial class Program { }
