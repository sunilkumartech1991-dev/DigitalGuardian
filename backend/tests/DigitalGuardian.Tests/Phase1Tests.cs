using DigitalGuardian.AI;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using DigitalGuardian.Infrastructure;
using DigitalGuardian.Infrastructure.Persistence;
using DigitalGuardian.SafetyEngine;

namespace DigitalGuardian.Tests;

public class PersistenceTests
{
    [Fact]
    public void ContentHasher_SameRequest_ProducesStableHash()
    {
        var request = new CheckRequest
        {
            CheckType = CheckType.Message,
            Content = "Test message",
            CategoryHint = CategoryHint.General
        };

        var hash1 = ContentHasher.HashCheckRequest(request);
        var hash2 = ContentHasher.HashCheckRequest(request);

        Assert.Equal(hash1, hash2);
        Assert.Equal(64, hash1.Length);
    }

    [Fact]
    public void CheckResultSerializer_RoundTripsFullResult()
    {
        var original = new CheckResult
        {
            Id = Guid.NewGuid(),
            Status = CheckStatus.Completed,
            RiskScore = 72,
            RiskLevel = RiskLevel.High,
            ScamCategory = "gov_impersonation",
            DetectedSignals = ["Government impersonation"],
            DoNot = ["Do not pay"],
            RecommendedActions = ["Report to cybercrime.gov.in"],
            ConfidenceNote = "High risk detected.",
            ReportingLinks = [new ReportingLink("Cyber Crime Portal", "https://cybercrime.gov.in")],
            ShareUrl = "https://example.com/check/result/abc",
            CreatedAt = DateTimeOffset.UtcNow
        };

        var json = CheckResultSerializer.ToJson(original);
        var restored = CheckResultSerializer.FromJson(json);

        Assert.Equal(original.Id, restored.Id);
        Assert.Equal(original.RiskScore, restored.RiskScore);
        Assert.Equal(original.RiskLevel, restored.RiskLevel);
        Assert.Equal(original.DetectedSignals, restored.DetectedSignals);
        Assert.Single(restored.ReportingLinks);
    }
}

public class EvalDatasetTests
{
    private static readonly string CasesPath = Path.GetFullPath(
        Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", "..", "..", "datasets", "eval", "cases.jsonl"));

    private static readonly string RepoRoot = Path.GetFullPath(
        Path.Combine(AppContext.BaseDirectory, "..", "..", "..", "..", "..", ".."));

    private static readonly string ReportPath = Path.Combine(RepoRoot, "datasets", "eval", "reports", "phase1.md");

    private static ISafetyEngine CreateEngine() => new SafetyEngineService(
        new NormalizationService(),
        new RuleEngine(),
        new ReputationEngineService(null),
        new HeuristicAiAnalysisService());

    [Fact]
    public async Task EvalDataset_MeetsPhase1DetectionTargets()
    {
        if (!File.Exists(CasesPath))
            return;

        var summary = await EvalMetrics.RunAsync(CasesPath, CreateEngine());
        Assert.True(summary.TotalCases >= 400, $"Expected ≥400 eval cases, found {summary.TotalCases}.");

        var detectionRate = (double)summary.ObviousDetected / summary.ObviousTotal;
        var falsePositiveRate = (double)summary.GenuineFalsePositives / summary.GenuineTotal;

        Assert.True(detectionRate >= 0.85,
            $"Obvious scam detection {detectionRate:P1} below 85% target ({summary.ObviousDetected}/{summary.ObviousTotal}).");
        Assert.True(falsePositiveRate <= 0.10,
            $"Genuine false positive rate {falsePositiveRate:P1} above 10% target ({summary.GenuineFalsePositives}/{summary.GenuineTotal}).");
        Assert.True(summary.BorderlineTooSafe <= (int)(summary.BorderlineTotal * 0.40),
            $"Borderline too-safe rate above 40% ({summary.BorderlineTooSafe}/{summary.BorderlineTotal}).");

        var multilingualRate = summary.MultilingualScamTotal == 0
            ? 0
            : (double)summary.MultilingualScamDetected / summary.MultilingualScamTotal;
        Assert.True(multilingualRate >= 0.85,
            $"Multilingual scam detection {multilingualRate:P1} below 85% ({summary.MultilingualScamDetected}/{summary.MultilingualScamTotal}).");
    }

    [Fact]
    public async Task EvalDataset_DumpSophisticatedMisses()
    {
        if (!File.Exists(CasesPath))
            return;

        var summary = await EvalMetrics.RunAsync(CasesPath, CreateEngine());
        var misses = await EvalMetrics.GetSophisticatedMissesAsync(CasesPath, CreateEngine());
        foreach (var miss in misses.OrderBy(m => m.Result.RiskScore).Take(30))
        {
            var snippet = miss.Case.Content.Length > 90 ? miss.Case.Content[..90] + "…" : miss.Case.Content;
            Console.WriteLine($"{miss.Case.Id}\t{miss.Result.RiskScore}\t{miss.Case.InputType}\t{snippet}");
        }
        Console.WriteLine($"SOPH_MISSES: {misses.Count}/100 detected={100 - misses.Count}");
    }

    [Fact]
    public async Task EvalDataset_DumpBorderlineTooSafe()
    {
        if (!File.Exists(CasesPath))
            return;

        var summary = await EvalMetrics.RunAsync(CasesPath, CreateEngine());
        foreach (var miss in summary.BorderlineTooSafeCases.OrderBy(m => m.Result.RiskScore))
        {
            var snippet = miss.Case.Content.Length > 100 ? miss.Case.Content[..100] + "…" : miss.Case.Content;
            Console.WriteLine($"{miss.Case.Id}\t{miss.Result.RiskScore}\t{miss.Case.CategoryHint}\t{snippet}");
        }
        Console.WriteLine($"TOTAL: {summary.BorderlineTooSafeCases.Count}/{summary.BorderlineTotal}");
    }

    [Fact]
    public async Task EvalDataset_WritePhase1Report()
    {
        if (!File.Exists(CasesPath))
            return;

        var summary = await EvalMetrics.RunAsync(CasesPath, CreateEngine());
        var markdown = EvalMetrics.FormatPhase1Markdown(summary, RepoRoot);
        Directory.CreateDirectory(Path.GetDirectoryName(ReportPath)!);
        await File.WriteAllTextAsync(ReportPath, markdown);
    }
}
