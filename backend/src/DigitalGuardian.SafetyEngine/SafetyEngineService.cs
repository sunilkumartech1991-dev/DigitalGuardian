using DigitalGuardian.Core;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;

namespace DigitalGuardian.SafetyEngine;

public sealed class SafetyEngineService : ISafetyEngine
{
    private readonly INormalizationService _normalization;
    private readonly IRuleEngine _ruleEngine;
    private readonly IReputationEngine _reputationEngine;
    private readonly IAiAnalysisService _aiAnalysis;

    public SafetyEngineService(
        INormalizationService normalization,
        IRuleEngine ruleEngine,
        IReputationEngine reputationEngine,
        IAiAnalysisService aiAnalysis)
    {
        _normalization = normalization;
        _ruleEngine = ruleEngine;
        _reputationEngine = reputationEngine;
        _aiAnalysis = aiAnalysis;
    }

    public async Task<CheckResult> AnalyzeAsync(CheckRequest request, CancellationToken cancellationToken = default)
    {
        var normalized = _normalization.Normalize(request);
        var rules = _ruleEngine.Evaluate(normalized);
        var reputationBoost = await _reputationEngine.GetReputationBoostAsync(normalized, cancellationToken);

        var score = Math.Min(rules.Score + reputationBoost, 100);
        var signals = rules.Signals.ToList();

        if (reputationBoost > 0 && !signals.Any(s => s.Contains("reputation", StringComparison.OrdinalIgnoreCase)))
            signals.Add("Known malicious pattern in reputation database");

        var preAiScore = score;
        var aiInvoked = false;
        var aiIncomplete = false;

        if (AiOrchestration.ShouldInvokeAi(preAiScore, reputationBoost, rules.RequiresAiAnalysis))
        {
            try
            {
                var aiResult = await _aiAnalysis.AnalyzeAsync(
                    normalized,
                    new RuleEvaluationResult { Score = preAiScore, Signals = signals, RequiresAiAnalysis = rules.RequiresAiAnalysis },
                    cancellationToken);

                if (aiResult is not null)
                {
                    aiInvoked = true;
                    foreach (var extra in aiResult.AdditionalSignals)
                    {
                        if (!signals.Contains(extra, StringComparer.OrdinalIgnoreCase))
                            signals.Add(extra);
                    }

                    if (aiResult.AdditionalSignals.Count > 0 && preAiScore < 80)
                        score = Math.Min(preAiScore + Math.Min(8, aiResult.AdditionalSignals.Count * 3), 100);
                }
            }
            catch
            {
                aiIncomplete = true;
            }
        }

        score = Math.Max(score, preAiScore >= 80 ? preAiScore : 0);

        var scamCategory = InferCategory(normalized, signals, score);
        if (aiInvoked && score >= 40 && scamCategory is null)
            scamCategory = InferFromSignals(signals);

        var level = MapRiskLevel(score, normalized.CheckType, signals.Count);
        var doNot = BuildDoNotList(score, signals);
        var actions = BuildRecommendedActions(level, normalized.CheckType);

        return new CheckResult
        {
            Id = Guid.NewGuid(),
            Status = CheckStatus.Completed,
            RiskScore = score,
            RiskLevel = level,
            ScamCategory = scamCategory,
            DetectedSignals = signals.Distinct().ToList(),
            DoNot = doNot,
            RecommendedActions = actions,
            ConfidenceNote = BuildConfidenceNote(level, normalized.CheckType, signals.Count, score, aiInvoked, aiIncomplete),
            ReportingLinks = DefaultReportingLinks(),
            CreatedAt = DateTimeOffset.UtcNow
        };
    }

    private static RiskLevel MapRiskLevel(int score, CheckType checkType, int signalCount)
    {
        if (score >= 80) return RiskLevel.Critical;
        if (score >= 60) return RiskLevel.High;
        if (score >= 30) return RiskLevel.Suspicious;

        if (checkType is CheckType.Phone or CheckType.Url or CheckType.Qr && signalCount > 0)
            return RiskLevel.Suspicious;

        return RiskLevel.Low;
    }

    private static string? InferCategory(NormalizedInput input, IReadOnlyList<string> signals, int score)
    {
        if (score < 30 && signals.Count == 0)
            return null;

        if (score >= 60)
        {
            var fromHint = TryCategoryFromHint(input.CategoryHint, signals);
            if (fromHint is not null)
                return fromHint;
        }

        if (score >= 40 || (score >= 30 && signals.Count >= 2))
            return InferFromSignals(signals);

        return null;
    }

    private static string? TryCategoryFromHint(CategoryHint hint, IReadOnlyList<string> signals) =>
        hint switch
        {
            CategoryHint.GovernmentImpersonation when signals.Any(s =>
                s.Contains("Government", StringComparison.OrdinalIgnoreCase) ||
                s.Contains("Threat", StringComparison.OrdinalIgnoreCase)) => "Government impersonation",
            CategoryHint.Investment when signals.Any(s =>
                s.Contains("Impossible", StringComparison.OrdinalIgnoreCase)) => "Investment scam",
            CategoryHint.Job when signals.Any(s =>
                s.Contains("Job", StringComparison.OrdinalIgnoreCase)) => "Job scam",
            CategoryHint.UpiPayment when signals.Any(s =>
                s.Contains("UPI", StringComparison.OrdinalIgnoreCase) ||
                s.Contains("Payment", StringComparison.OrdinalIgnoreCase)) => "UPI / payment scam",
            CategoryHint.WhatsappSms when signals.Any(s =>
                s.Contains("WhatsApp", StringComparison.OrdinalIgnoreCase) ||
                s.Contains("Courier", StringComparison.OrdinalIgnoreCase)) => "WhatsApp / SMS scam",
            _ => null
        };

    private static string? InferFromSignals(IReadOnlyList<string> signals)
    {
        if (signals.Count == 0) return null;
        if (signals.Any(s => s.Contains("Government", StringComparison.OrdinalIgnoreCase) || s.Contains("AI: coercive", StringComparison.OrdinalIgnoreCase))) return "Government impersonation";
        if (signals.Any(s => s.Contains("UPI", StringComparison.OrdinalIgnoreCase) || s.Contains("Payment", StringComparison.OrdinalIgnoreCase))) return "UPI / payment scam";
        if (signals.Any(s => s.Contains("URL", StringComparison.OrdinalIgnoreCase) || s.Contains("domain", StringComparison.OrdinalIgnoreCase) || s.Contains("typosquat", StringComparison.OrdinalIgnoreCase))) return "Phishing link";
        if (signals.Any(s => s.Contains("international", StringComparison.OrdinalIgnoreCase))) return "Suspicious caller";
        if (signals.Any(s => s.Contains("Remote", StringComparison.OrdinalIgnoreCase))) return "Remote-access scam";
        if (signals.Any(s => s.Contains("Job", StringComparison.OrdinalIgnoreCase) || s.Contains("credential harvesting", StringComparison.OrdinalIgnoreCase))) return "Job scam";
        if (signals.Any(s => s.Contains("Impossible", StringComparison.OrdinalIgnoreCase))) return "Investment scam";
        return "Suspicious activity";
    }

    private static IReadOnlyList<string> BuildDoNotList(int score, IReadOnlyList<string> signals)
    {
        if (score < 30) return [];

        var list = new List<string>();

        if (score < 60)
        {
            list.Add("Share OTP");
            list.Add("Transfer money");
            return list;
        }

        list.AddRange([
            "Transfer money",
            "Share OTP",
            "Share your screen",
            "Install remote-access software"
        ]);

        if (signals.Any(s => s.Contains("Video", StringComparison.OrdinalIgnoreCase)))
            list.Add("Stay on the video call");

        if (signals.Any(s => s.Contains("Isolation", StringComparison.OrdinalIgnoreCase)))
            list.Add("Follow instructions to keep secrets");

        if (signals.Any(s => s.Contains("URL", StringComparison.OrdinalIgnoreCase) || s.Contains("link", StringComparison.OrdinalIgnoreCase)))
            list.Add("Enter passwords or OTP on this link");

        return list;
    }

    private static IReadOnlyList<string> BuildRecommendedActions(RiskLevel level, CheckType checkType) =>
        (level, checkType) switch
        {
            (RiskLevel.Critical or RiskLevel.High, CheckType.Phone) =>
            [
                "Hang up immediately",
                "Do not call back numbers they give you",
                "Contact your bank via the number on your card if money was discussed",
                "Report at cybercrime.gov.in with the caller number"
            ],
            (RiskLevel.Critical or RiskLevel.High, CheckType.Url or CheckType.Qr) =>
            [
                "Do not open the link or enter any details",
                "Delete the message and block the sender",
                "Verify independently by opening the official app or website directly",
                "Report at cybercrime.gov.in if you were targeted"
            ],
            (RiskLevel.Critical or RiskLevel.High, _) =>
            [
                "End the call or stop responding immediately",
                "Contact someone you trust",
                "Preserve evidence (screenshots, numbers, messages)",
                "Report at cybercrime.gov.in if you were targeted"
            ],
            (RiskLevel.Suspicious, CheckType.Phone) =>
            [
                "Do not share OTP or personal details on this call",
                "Hang up and call back using the official number from your bank card or website",
                "Ask a trusted person to help verify"
            ],
            (RiskLevel.Suspicious, CheckType.Url or CheckType.Qr) =>
            [
                "Do not enter passwords or payment details on this link",
                "Open the official app or website directly instead of using this URL",
                "Ask a trusted person to review this"
            ],
            (RiskLevel.Suspicious, _) =>
            [
                "Do not pay or share codes yet",
                "Verify through official channels independently",
                "Ask a trusted person to review this"
            ],
            (_, CheckType.Phone) =>
            [
                "Treat unknown callers cautiously — caller ID can be spoofed",
                "Never share OTP or UPI PIN over the phone",
                "Verify through official channels if unsure"
            ],
            (_, CheckType.Url or CheckType.Qr) =>
            [
                "Avoid entering passwords on links from messages",
                "When unsure, open the official website or app directly",
                "Stay cautious — we cannot confirm this link is safe"
            ],
            _ =>
            [
                "Stay cautious and verify independently",
                "Do not share OTP or passwords with anyone"
            ]
        };

    private static string BuildConfidenceNote(
        RiskLevel level,
        CheckType checkType,
        int signalCount,
        int score,
        bool aiInvoked,
        bool aiIncomplete)
    {
        var prefix = aiIncomplete
            ? "Analysis incomplete — showing rule-based result only. "
            : aiInvoked
                ? "Analysis uses deterministic rules with secondary AI review in the ambiguous band. "
                : "Analysis uses deterministic rules only (no AI guessing). ";

        return (level, checkType) switch
        {
            (RiskLevel.Low, CheckType.Phone) =>
                prefix + "We cannot confirm this caller is safe. Our rules did not match known scam patterns for this number — caller ID can be spoofed.",
            (RiskLevel.Low, CheckType.Url or CheckType.Qr) =>
                prefix + "We cannot confirm this link is safe. Our rules did not match known malicious patterns — avoid entering passwords or payment details.",
            (RiskLevel.Low, CheckType.Payment) =>
                prefix + "We cannot confirm this payee is safe. No strong payment scam patterns were detected — always confirm the name in your UPI app before paying.",
            (RiskLevel.Low, _) =>
                prefix + "We cannot confirm this is 100% safe. Our rules did not match known scam patterns — verify through official channels.",
            (RiskLevel.Suspicious, _) when score < 40 =>
                prefix + "We cannot confirm this is safe. Some caution signals were found, but evidence is limited. When unsure, do not pay or share codes.",
            (RiskLevel.Suspicious, _) =>
                prefix + "We cannot confirm this is safe. Some suspicious signals were found.",
            _ =>
                prefix + "This interaction shows strong scam indicators. Treat it as high risk."
        };
    }

    private static IReadOnlyList<ReportingLink> DefaultReportingLinks() =>
    [
        new("Report on cybercrime.gov.in", "https://cybercrime.gov.in/"),
        new("Cyber Helpline 1930", "tel:1930")
    ];
}
