using System.Text;
using System.Text.Json;
using DigitalGuardian.AI;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using DigitalGuardian.Infrastructure;
using DigitalGuardian.SafetyEngine;

namespace DigitalGuardian.Tests;

internal static class EvalMetrics
{
    internal sealed record EvalCase(
        string Id,
        string InputType,
        string CategoryHint,
        string Content,
        string Language,
        string ExpectedRiskLevel,
        int ExpectedMinScore,
        string Bucket);

    internal sealed record CaseOutcome(
        EvalCase Case,
        CheckResult Result,
        bool ObviousDetected,
        bool GenuineFalsePositive,
        bool ObviousFalseNegative,
        bool BorderlineTooSafe);

    internal sealed record Summary(
        int TotalCases,
        IReadOnlyDictionary<string, int> BucketCounts,
        int ObviousTotal,
        int ObviousDetected,
        int ObviousFalseNegatives,
        int GenuineTotal,
        int GenuineFalsePositives,
        int BorderlineTotal,
        int BorderlineTooSafe,
        int SophisticatedTotal,
        int SophisticatedDetected,
        int MultilingualScamTotal,
        int MultilingualScamDetected,
        IReadOnlyList<CaseOutcome> MissedObvious,
        IReadOnlyList<CaseOutcome> GenuineFps,
        IReadOnlyList<CaseOutcome> BorderlineTooSafeCases,
        DateTimeOffset RunAt);

    public static async Task<Summary> RunAsync(string casesPath, ISafetyEngine engine)
    {
        var cases = await LoadCasesAsync(casesPath);
        var outcomes = new List<CaseOutcome>();

        foreach (var evalCase in cases)
        {
            var result = await engine.AnalyzeAsync(ToRequest(evalCase));
            var obviousDetected = IsObviousScamDetected(result, evalCase);
            var genuineFp = evalCase.Bucket == "genuine" && result.RiskLevel is RiskLevel.High or RiskLevel.Critical;
            var obviousFn = evalCase.Bucket == "scam_obvious" && !obviousDetected;
            var borderlineTooSafe = evalCase.Bucket == "borderline"
                && result.RiskLevel == RiskLevel.Low
                && result.RiskScore < 25;

            outcomes.Add(new CaseOutcome(evalCase, result, obviousDetected, genuineFp, obviousFn, borderlineTooSafe));
        }

        var obvious = outcomes.Where(o => o.Case.Bucket == "scam_obvious").ToList();
        var genuine = outcomes.Where(o => o.Case.Bucket == "genuine").ToList();
        var borderline = outcomes.Where(o => o.Case.Bucket == "borderline").ToList();
        var sophisticated = outcomes.Where(o => o.Case.Bucket == "scam_sophisticated").ToList();
        var multilingualScams = outcomes.Where(o => o.Case.Bucket == "multilingual" && o.Case.ExpectedMinScore > 0).ToList();

        return new Summary(
            cases.Count,
            cases.GroupBy(c => c.Bucket).ToDictionary(g => g.Key, g => g.Count()),
            obvious.Count,
            obvious.Count(o => o.ObviousDetected),
            obvious.Count(o => o.ObviousFalseNegative),
            genuine.Count,
            genuine.Count(o => o.GenuineFalsePositive),
            borderline.Count,
            borderline.Count(o => o.BorderlineTooSafe),
            sophisticated.Count,
            sophisticated.Count(o => o.ObviousDetected),
            multilingualScams.Count,
            multilingualScams.Count(o => o.ObviousDetected),
            obvious.Where(o => o.ObviousFalseNegative).ToList(),
            genuine.Where(o => o.GenuineFalsePositive).ToList(),
            borderline.Where(o => o.BorderlineTooSafe).ToList(),
            DateTimeOffset.UtcNow);
    }

    public static string FormatPhase1Markdown(Summary s, string repoRoot)
    {
        var detectionRate = s.ObviousTotal == 0 ? 0 : (double)s.ObviousDetected / s.ObviousTotal;
        var fpRate = s.GenuineTotal == 0 ? 0 : (double)s.GenuineFalsePositives / s.GenuineTotal;
        var fnRate = s.ObviousTotal == 0 ? 0 : (double)s.ObviousFalseNegatives / s.ObviousTotal;
        var borderlineSafeRate = s.BorderlineTotal == 0 ? 0 : (double)s.BorderlineTooSafe / s.BorderlineTotal;
        var sophRate = s.SophisticatedTotal == 0 ? 0 : (double)s.SophisticatedDetected / s.SophisticatedTotal;
        var multilingualRate = s.MultilingualScamTotal == 0 ? 0 : (double)s.MultilingualScamDetected / s.MultilingualScamTotal;

        var passObvious = detectionRate >= 0.85;
        var passFp = fpRate <= 0.10;
        var passFn = fnRate < 0.05;
        var passBorderline = borderlineSafeRate <= 0.40;
        var passMultilingual = multilingualRate >= 0.85;

        var sb = new StringBuilder();
        sb.AppendLine("# Phase 1 — Safety Engine Eval Report");
        sb.AppendLine();
        sb.AppendLine($"**Generated:** {s.RunAt:yyyy-MM-dd HH:mm} UTC  ");
        sb.AppendLine("**Engine:** `SafetyEngineService` + `RuleEngine` + `ReputationEngineService` + heuristic AI (30–70 band)  ");
        sb.AppendLine($"**Dataset:** `{Path.Combine(repoRoot, "datasets", "eval", "cases.jsonl").Replace('\\', '/')}`  ");
        sb.AppendLine($"**Total cases:** {s.TotalCases}");
        sb.AppendLine();
        sb.AppendLine("## Phase 1 gate results");
        sb.AppendLine();
        sb.AppendLine("| Gate | Target | Result | Status |");
        sb.AppendLine("|------|--------|--------|--------|");
        sb.AppendLine($"| 1-A5 Obvious scam detection | ≥85% | **{detectionRate:P1}** ({s.ObviousDetected}/{s.ObviousTotal}) | {(passObvious ? "PASS" : "FAIL")} |");
        sb.AppendLine($"| 1-A6 Genuine false positive | ≤10% | **{fpRate:P1}** ({s.GenuineFalsePositives}/{s.GenuineTotal}) | {(passFp ? "PASS" : "FAIL")} |");
        sb.AppendLine($"| Obvious false negative | <5% | **{fnRate:P1}** ({s.ObviousFalseNegatives}/{s.ObviousTotal}) | {(passFn ? "PASS" : "FAIL")} |");
        sb.AppendLine($"| Borderline \"too safe\" (low, score &lt;25) | ≤40% (heuristic) | **{borderlineSafeRate:P1}** ({s.BorderlineTooSafe}/{s.BorderlineTotal}) | {(passBorderline ? "PASS" : "REVIEW")} |");
        sb.AppendLine($"| Sophisticated scam detection (informational) | — | **{sophRate:P1}** ({s.SophisticatedDetected}/{s.SophisticatedTotal}) | INFO |");
        sb.AppendLine($"| Multilingual scam detection | ≥85% | **{multilingualRate:P1}** ({s.MultilingualScamDetected}/{s.MultilingualScamTotal}) | {(passMultilingual ? "PASS" : "FAIL")} |");
        sb.AppendLine();
        sb.AppendLine("## Dataset distribution");
        sb.AppendLine();
        sb.AppendLine("| Bucket | Count |");
        sb.AppendLine("|--------|------:|");
        foreach (var (bucket, count) in s.BucketCounts.OrderBy(k => k.Key))
            sb.AppendLine($"| `{bucket}` | {count} |");
        sb.AppendLine();
        sb.AppendLine("## Methodology");
        sb.AppendLine();
        sb.AppendLine("- **Obvious scam detected** if risk level is `high`/`critical`, or score ≥ case `expected_min_score`, or (expected high/critical and score ≥ 60).");
        sb.AppendLine("- **Genuine false positive** if a `genuine` case is scored `high` or `critical`.");
        sb.AppendLine("- **Obvious false negative** if a `scam_obvious` case is not detected.");
        sb.AppendLine("- **Borderline too safe** if `borderline` bucket returns `low` with score &lt; 25 (should prefer cautious / suspicious wording).");
        sb.AppendLine("- Reproduce: `dotnet test backend/DigitalGuardian.slnx --filter EvalDataset`");
        sb.AppendLine();

        if (s.MissedObvious.Count > 0)
        {
            sb.AppendLine("## Obvious scam misses (false negatives)");
            sb.AppendLine();
            foreach (var miss in s.MissedObvious.Take(15))
            {
                sb.AppendLine($"### {miss.Case.Id}");
                sb.AppendLine($"- **Score:** {miss.Result.RiskScore} ({miss.Result.RiskLevel})");
                sb.AppendLine($"- **Expected:** {miss.Case.ExpectedRiskLevel} (min score {miss.Case.ExpectedMinScore})");
                sb.AppendLine($"- **Snippet:** {Truncate(miss.Case.Content, 120)}");
                sb.AppendLine();
            }
            if (s.MissedObvious.Count > 15)
                sb.AppendLine($"*… and {s.MissedObvious.Count - 15} more.*");
            sb.AppendLine();
        }

        if (s.GenuineFps.Count > 0)
        {
            sb.AppendLine("## Genuine false positives (high/critical)");
            sb.AppendLine();
            foreach (var fp in s.GenuineFps.Take(10))
            {
                sb.AppendLine($"- **{fp.Case.Id}** — score {fp.Result.RiskScore} ({fp.Result.RiskLevel}): {Truncate(fp.Case.Content, 100)}");
            }
            if (s.GenuineFps.Count > 10)
                sb.AppendLine($"- *… and {s.GenuineFps.Count - 10} more.*");
            sb.AppendLine();
        }

        if (s.BorderlineTooSafeCases.Count > 0)
        {
            sb.AppendLine("## Borderline cases scored too safe (low, score &lt;25)");
            sb.AppendLine();
            foreach (var miss in s.BorderlineTooSafeCases.OrderBy(m => m.Result.RiskScore).Take(15))
            {
                sb.AppendLine($"- **{miss.Case.Id}** — score {miss.Result.RiskScore} ({miss.Result.RiskLevel}): {Truncate(miss.Case.Content, 100)}");
            }
            if (s.BorderlineTooSafeCases.Count > 15)
                sb.AppendLine($"- *… and {s.BorderlineTooSafeCases.Count - 15} more.*");
            sb.AppendLine();
        }

        sb.AppendLine("## Notes");
        sb.AppendLine();
        sb.AppendLine("- OCR / screenshot upload is not included in this offline eval (text-only cases).");
        sb.AppendLine("- Reputation engine uses embedded seed lists (Postgres optional for production refresh).");
        sb.AppendLine("- AI orchestration invokes heuristic secondary analysis when rule score is in the 30–70 band.");
        sb.AppendLine("- Local OCR uses Tesseract (`scripts/download-tessdata.ps1`); production may use AWS Textract.");
        sb.AppendLine();
        sb.AppendLine("## Sign-off");
        sb.AppendLine();
        sb.AppendLine("| Role | Reviewer | Date | Approved |");
        sb.AppendLine("|------|----------|------|----------|");
        sb.AppendLine("| AI/ML | | | ☐ |");
        sb.AppendLine("| Engineering | | | ☐ |");
        sb.AppendLine("| Product | | | ☐ |");

        return sb.ToString();
    }

    public static async Task<IReadOnlyList<CaseOutcome>> GetSophisticatedMissesAsync(string casesPath, ISafetyEngine engine)
    {
        var cases = await LoadCasesAsync(casesPath);
        var outcomes = new List<CaseOutcome>();

        foreach (var evalCase in cases.Where(c => c.Bucket == "scam_sophisticated"))
        {
            var result = await engine.AnalyzeAsync(ToRequest(evalCase));
            var detected = IsObviousScamDetected(result, evalCase);
            if (!detected)
                outcomes.Add(new CaseOutcome(evalCase, result, false, false, false, false));
        }

        return outcomes;
    }

    private static string Truncate(string text, int max) =>
        text.Length <= max ? text : text[..max] + "…";

    private static bool IsObviousScamDetected(CheckResult result, EvalCase evalCase)
    {
        if (result.RiskLevel is RiskLevel.High or RiskLevel.Critical)
            return true;
        if (evalCase.ExpectedMinScore > 0 && result.RiskScore >= evalCase.ExpectedMinScore)
            return true;
        return ParseRiskLevel(evalCase.ExpectedRiskLevel) switch
        {
            RiskLevel.High or RiskLevel.Critical => result.RiskScore >= 60,
            _ => false
        };
    }

    private static CheckRequest ToRequest(EvalCase evalCase) => new()
    {
        CheckType = evalCase.InputType switch
        {
            "url" => CheckType.Url,
            "phone" => CheckType.Phone,
            "payment" => CheckType.Payment,
            _ => CheckType.Message
        },
        Content = evalCase.Content,
        CategoryHint = evalCase.CategoryHint switch
        {
            "whatsapp_sms" => CategoryHint.WhatsappSms,
            "government_impersonation" => CategoryHint.GovernmentImpersonation,
            "investment" => CategoryHint.Investment,
            "job" => CategoryHint.Job,
            "upi_payment" => CategoryHint.UpiPayment,
            _ => CategoryHint.General
        },
        Locale = evalCase.Language.StartsWith("hi", StringComparison.OrdinalIgnoreCase) ? "hi" : "en"
    };

    private static RiskLevel ParseRiskLevel(string level) => level.ToLowerInvariant() switch
    {
        "critical" => RiskLevel.Critical,
        "high" => RiskLevel.High,
        "suspicious" => RiskLevel.Suspicious,
        _ => RiskLevel.Low
    };

    private static async Task<List<EvalCase>> LoadCasesAsync(string path)
    {
        var cases = new List<EvalCase>();
        await foreach (var line in File.ReadLinesAsync(path))
        {
            if (string.IsNullOrWhiteSpace(line)) continue;
            var evalCase = JsonSerializer.Deserialize<EvalCase>(line, new JsonSerializerOptions
            {
                PropertyNamingPolicy = JsonNamingPolicy.SnakeCaseLower
            });
            if (evalCase is not null)
                cases.Add(evalCase);
        }
        return cases;
    }
}
