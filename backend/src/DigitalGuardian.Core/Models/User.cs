namespace DigitalGuardian.Core.Models;

public sealed record User(
    Guid Id,
    string Phone,
    string Tier,
    string Locale,
    DateTimeOffset CreatedAt);
