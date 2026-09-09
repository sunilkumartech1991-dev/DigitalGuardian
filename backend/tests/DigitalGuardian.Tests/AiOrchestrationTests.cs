using DigitalGuardian.Core;
using DigitalGuardian.AI;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Models;
using DigitalGuardian.Infrastructure;
using DigitalGuardian.SafetyEngine;

namespace DigitalGuardian.Tests;

public class AiOrchestrationTests
{
    [Theory]
    [InlineData(90, 0, false)]
    [InlineData(15, 0, false)]
    [InlineData(45, 0, true)]
    [InlineData(25, 50, true)]
    [InlineData(72, 0, false)]
    public void ShouldInvokeAi_MatchesPrdBand(int score, int reputationBoost, bool expected) =>
        Assert.Equal(expected, AiOrchestration.ShouldInvokeAi(score, reputationBoost));

    [Fact]
    public async Task AnalyzeAsync_AmbiguousMessage_IncludesAiReviewNote()
    {
        var engine = new SafetyEngineService(
            new NormalizationService(),
            new RuleEngine(),
            new ReputationEngineService(null),
            new HeuristicAiAnalysisService());

        var result = await engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Message,
            Content = "Hello from HR — please upload Aadhaar for pre-screening at tcs-careers-verify.com before Friday.",
            CategoryHint = CategoryHint.Job
        });

        Assert.InRange(result.RiskScore, 30, 100);
        Assert.Contains("AI review", result.ConfidenceNote, StringComparison.OrdinalIgnoreCase);
    }
}

public class ReputationEngineTests
{
    [Fact]
    public async Task GetReputationBoost_KnownBadDomain_ReturnsBoost()
    {
        var engine = new ReputationEngineService(null);
        var input = new NormalizedInput
        {
            CheckType = CheckType.Url,
            Text = "https://paytm-wallet-kyc.com/verify",
            CategoryHint = CategoryHint.General,
            ExtractedUrls = ["https://paytm-wallet-kyc.com/verify"]
        };

        var boost = await engine.GetReputationBoostAsync(input);

        Assert.True(boost >= 40);
    }
}
