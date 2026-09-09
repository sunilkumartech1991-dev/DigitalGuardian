using DigitalGuardian.Core.Enums;

namespace DigitalGuardian.Core.Models;

public sealed record CheckRequest
{
    public required CheckType CheckType { get; init; }
    public string? Content { get; init; }
    public CategoryHint CategoryHint { get; init; } = CategoryHint.General;
    public string Locale { get; init; } = "en";
    public PaymentContext? Payment { get; init; }
}

public sealed record PaymentContext
{
    public string? UpiId { get; init; }
    public decimal? Amount { get; init; }
    public string Currency { get; init; } = "INR";
    public string? Context { get; init; }
}

public sealed record CheckResult
{
    public required Guid Id { get; init; }
    public required CheckStatus Status { get; init; }
    public required int RiskScore { get; init; }
    public required RiskLevel RiskLevel { get; init; }
    public string? ScamCategory { get; init; }
    public IReadOnlyList<string> DetectedSignals { get; init; } = [];
    public IReadOnlyList<string> DoNot { get; init; } = [];
    public IReadOnlyList<string> RecommendedActions { get; init; } = [];
    public string ConfidenceNote { get; init; } = "We cannot confirm this is safe. Please verify independently.";
    public IReadOnlyList<ReportingLink> ReportingLinks { get; init; } = [];
    public string? ShareUrl { get; init; }
    public string? ExtractedText { get; init; }
    public string? StatusMessage { get; init; }
    public DateTimeOffset CreatedAt { get; init; } = DateTimeOffset.UtcNow;
}

public sealed record ReportingLink(string Label, string Url);

public sealed record NormalizedInput
{
    public required CheckType CheckType { get; init; }
    public required string Text { get; init; }
    public CategoryHint CategoryHint { get; init; }
    public string Locale { get; init; } = "en";
    public IReadOnlyList<string> ExtractedUrls { get; init; } = [];
    public IReadOnlyList<string> ExtractedPhones { get; init; } = [];
}

public sealed record RuleEvaluationResult
{
    public required int Score { get; init; }
    public IReadOnlyList<string> Signals { get; init; } = [];
    public bool RequiresAiAnalysis { get; init; }
}

public sealed record FeedbackRequest
{
    public required bool Helpful { get; init; }
    public string? Comment { get; init; }
    public bool ReportedIncorrect { get; init; }
}
