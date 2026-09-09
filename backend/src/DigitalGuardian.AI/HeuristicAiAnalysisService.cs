using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;

namespace DigitalGuardian.AI;

/// <summary>
/// Phase 1 local AI stand-in: structured second-pass analysis without an external LLM.
/// Replace with OpenAI/Claude provider when API keys are configured.
/// </summary>
public sealed class HeuristicAiAnalysisService : IAiAnalysisService
{
    public Task<AiAnalysisResult?> AnalyzeAsync(
        NormalizedInput input,
        RuleEvaluationResult rules,
        CancellationToken cancellationToken = default)
    {
        var text = input.Text.ToLowerInvariant();
        var signals = new List<string>();
        string? category = null;

        if (text.Contains("video call", StringComparison.Ordinal) || text.Contains("camera on", StringComparison.Ordinal))
        {
            signals.Add("AI: coercive video verification pattern");
            category ??= "Government impersonation";
        }

        if (text.Contains("mat batana", StringComparison.Ordinal) || text.Contains("kisi ko mat", StringComparison.Ordinal))
        {
            signals.Add("AI: isolation / secrecy instruction");
            category ??= "Government impersonation";
        }

        if (text.Contains("escrow", StringComparison.Ordinal) || text.Contains("verification ke liye", StringComparison.Ordinal))
        {
            signals.Add("AI: verification payment narrative");
            category ??= "UPI / payment scam";
        }

        if (text.Contains("sebi", StringComparison.Ordinal) && text.Contains("accuracy", StringComparison.Ordinal))
        {
            signals.Add("AI: fake regulatory endorsement");
            category ??= "Investment scam";
        }

        if (text.Contains("pre-screening", StringComparison.Ordinal) || text.Contains("aadhaar", StringComparison.Ordinal))
        {
            signals.Add("AI: credential harvesting under job pretense");
            category ??= "Job scam";
        }

        if (text.Contains("kyc-update", StringComparison.Ordinal) || text.Contains("secure-kyc", StringComparison.Ordinal))
        {
            signals.Add("AI: typosquat KYC portal reference");
            category ??= "Phishing link";
        }

        if (signals.Count == 0 && rules.Signals.Count >= 2)
        {
            signals.Add("AI: multiple weak indicators combined");
            category = InferCategoryFromRules(rules.Signals);
        }

        if (signals.Count == 0)
            return Task.FromResult<AiAnalysisResult?>(null);

        var explanation = "Secondary analysis flagged additional caution patterns beyond deterministic rules alone.";

        return Task.FromResult<AiAnalysisResult?>(new AiAnalysisResult(
            category,
            signals,
            explanation));
    }

    private static string? InferCategoryFromRules(IReadOnlyList<string> ruleSignals)
    {
        if (ruleSignals.Any(s => s.Contains("Government", StringComparison.OrdinalIgnoreCase)))
            return "Government impersonation";
        if (ruleSignals.Any(s => s.Contains("Payment", StringComparison.OrdinalIgnoreCase) || s.Contains("UPI", StringComparison.OrdinalIgnoreCase)))
            return "UPI / payment scam";
        if (ruleSignals.Any(s => s.Contains("Job", StringComparison.OrdinalIgnoreCase)))
            return "Job scam";
        if (ruleSignals.Any(s => s.Contains("Impossible", StringComparison.OrdinalIgnoreCase)))
            return "Investment scam";
        return "Suspicious activity";
    }
}
