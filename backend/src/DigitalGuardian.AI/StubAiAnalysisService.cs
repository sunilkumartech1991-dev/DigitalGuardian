using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;

namespace DigitalGuardian.AI;

/// <summary>
/// Phase 0: AI is disabled. Returns null so no synthetic signals or categories are injected.
/// Phase 1 replaces with provider abstraction (OpenAI / Claude / local SLM).
/// </summary>
public sealed class StubAiAnalysisService : IAiAnalysisService
{
    public Task<AiAnalysisResult?> AnalyzeAsync(
        NormalizedInput input,
        RuleEvaluationResult rules,
        CancellationToken cancellationToken = default) =>
        Task.FromResult<AiAnalysisResult?>(null);
}
