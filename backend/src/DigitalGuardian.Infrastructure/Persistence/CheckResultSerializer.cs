using System.Text.Json;
using System.Text.Json.Serialization;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Models;

namespace DigitalGuardian.Infrastructure.Persistence;

public static class CheckResultSerializer
{
    private static readonly JsonSerializerOptions Options = new()
    {
        PropertyNamingPolicy = JsonNamingPolicy.CamelCase,
        Converters = { new JsonStringEnumConverter(JsonNamingPolicy.CamelCase) }
    };

    public static string ToJson(CheckResult result) => JsonSerializer.Serialize(result, Options);

    public static CheckResult FromJson(string json) =>
        JsonSerializer.Deserialize<CheckResult>(json, Options)
        ?? throw new InvalidOperationException("Stored check result JSON was empty.");
}
