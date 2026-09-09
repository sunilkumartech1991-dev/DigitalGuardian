using DigitalGuardian.Core.Interfaces;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;

namespace DigitalGuardian.AI;

public static class AiServiceCollectionExtensions
{
    public static IServiceCollection AddDigitalGuardianAi(this IServiceCollection services, IConfiguration configuration)
    {
        var provider = configuration["Ai:Provider"]?.Trim().ToLowerInvariant() ?? "heuristic";

        services.AddSingleton<IAiAnalysisService>(provider switch
        {
            "none" or "disabled" or "stub" => new StubAiAnalysisService(),
            _ => new HeuristicAiAnalysisService()
        });

        return services;
    }
}
