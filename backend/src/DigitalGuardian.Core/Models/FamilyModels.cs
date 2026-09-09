namespace DigitalGuardian.Core.Models;

public sealed record FamilyContact(
    Guid Id,
    Guid ProtectorUserId,
    Guid ProtectedUserId,
    string Relationship,
    DateTimeOffset? ConsentAt,
    bool AlertsEnabled,
    DateTimeOffset CreatedAt);

public sealed record FamilyInvite(
    Guid Id,
    string Token,
    Guid ProtectorUserId,
    string ProtectedPhoneE164,
    string Relationship,
    string Status,
    DateTimeOffset ExpiresAt,
    DateTimeOffset CreatedAt);

public sealed record FamilyContactView(
    Guid Id,
    string Role,
    string OtherPhoneMasked,
    string Relationship,
    bool AlertsEnabled,
    bool ConsentGiven,
    DateTimeOffset CreatedAt);

public sealed record FamilyInvitePreview(
    string Token,
    string ProtectorPhoneMasked,
    string Relationship,
    string Status,
    DateTimeOffset ExpiresAt);

public sealed record FamilyPushMessage(
    string Title,
    string Body,
    IReadOnlyDictionary<string, string> Data);
