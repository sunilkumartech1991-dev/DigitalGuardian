namespace DigitalGuardian.Core;

public static class AiOrchestration
{
    public const int InvokeMinScore = 30;
    public const int InvokeMaxScore = 70;
    public const int SkipHighScore = 80;
    public const int SkipLowScore = 25;

    /// <summary>
    /// PRD §8.4 — call LLM only in the ambiguous band (and never when rules already critical).
    /// </summary>
    public static bool ShouldInvokeAi(int ruleScore, int reputationBoost, bool rulesRequestAi = false)
    {
        if (ruleScore >= SkipHighScore)
            return false;

        if (ruleScore <= SkipLowScore && reputationBoost == 0 && !rulesRequestAi)
            return false;

        if (reputationBoost >= 30 && ruleScore < SkipHighScore)
            return true;

        if (ruleScore is >= InvokeMinScore and <= InvokeMaxScore)
            return true;

        return rulesRequestAi && ruleScore > SkipLowScore && ruleScore < SkipHighScore;
    }
}
