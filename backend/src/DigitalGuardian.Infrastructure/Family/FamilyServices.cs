using System.Collections.Concurrent;
using DigitalGuardian.Core;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using Microsoft.Extensions.Logging;

namespace DigitalGuardian.Infrastructure.Family;

public sealed class InMemoryFamilyService : IFamilyService
{
    private readonly ConcurrentDictionary<string, FamilyInvite> _invites = new();
    private readonly ConcurrentDictionary<Guid, FamilyContact> _contacts = new();
    private readonly IUserRepository _users;

    public InMemoryFamilyService(IUserRepository users) => _users = users;

    public async Task<FamilyInvite> CreateInviteAsync(Guid protectorUserId, string protectedPhoneE164, string relationship, string shareBaseUrl, CancellationToken cancellationToken = default)
    {
        if (!PhoneNormalizer.TryNormalize(protectedPhoneE164, out var phone))
            throw new ArgumentException("Invalid phone number.");

        var token = Guid.NewGuid().ToString("N")[..16];
        var invite = new FamilyInvite(
            Guid.NewGuid(),
            token,
            protectorUserId,
            phone,
            relationship.Trim(),
            "pending",
            DateTimeOffset.UtcNow.AddDays(7),
            DateTimeOffset.UtcNow);

        _invites[token] = invite;
        return invite;
    }

    public async Task<FamilyInvitePreview?> GetInvitePreviewAsync(string token, CancellationToken cancellationToken = default)
    {
        if (!_invites.TryGetValue(token, out var invite) || invite.Status != "pending" || invite.ExpiresAt < DateTimeOffset.UtcNow)
            return null;

        var protector = await _users.GetByIdAsync(invite.ProtectorUserId, cancellationToken);
        if (protector is null) return null;

        return new FamilyInvitePreview(
            invite.Token,
            MaskPhone(protector.Phone),
            invite.Relationship,
            invite.Status,
            invite.ExpiresAt);
    }

    public async Task<FamilyContact> AcceptInviteAsync(string token, Guid protectedUserId, CancellationToken cancellationToken = default)
    {
        if (!_invites.TryGetValue(token, out var invite) || invite.Status != "pending" || invite.ExpiresAt < DateTimeOffset.UtcNow)
            throw new InvalidOperationException("Invite is invalid or expired.");

        var protectedUser = await _users.GetByIdAsync(protectedUserId, cancellationToken)
            ?? throw new InvalidOperationException("User not found.");

        if (protectedUser.Phone != invite.ProtectedPhoneE164)
            throw new InvalidOperationException("This invite was sent to a different phone number.");

        if (invite.ProtectorUserId == protectedUserId)
            throw new InvalidOperationException("You cannot accept your own invite.");

        var existing = _contacts.Values.FirstOrDefault(c =>
            c.ProtectorUserId == invite.ProtectorUserId && c.ProtectedUserId == protectedUserId);
        if (existing is not null)
            return existing with { ConsentAt = DateTimeOffset.UtcNow, AlertsEnabled = true };

        var contact = new FamilyContact(
            Guid.NewGuid(),
            invite.ProtectorUserId,
            protectedUserId,
            invite.Relationship,
            DateTimeOffset.UtcNow,
            true,
            DateTimeOffset.UtcNow);

        _contacts[contact.Id] = contact;
        _invites[token] = invite with { Status = "accepted" };
        return contact;
    }

    public async Task<IReadOnlyList<FamilyContactView>> ListContactsAsync(Guid userId, CancellationToken cancellationToken = default)
    {
        var views = new List<FamilyContactView>();
        foreach (var c in _contacts.Values)
        {
            if (c.ProtectorUserId == userId)
            {
                var other = await _users.GetByIdAsync(c.ProtectedUserId, cancellationToken);
                if (other is not null)
                {
                    views.Add(new FamilyContactView(
                        c.Id, "protector", MaskPhone(other.Phone), c.Relationship,
                        c.AlertsEnabled, c.ConsentAt.HasValue, c.CreatedAt));
                }
            }
            else if (c.ProtectedUserId == userId)
            {
                var other = await _users.GetByIdAsync(c.ProtectorUserId, cancellationToken);
                if (other is not null)
                {
                    views.Add(new FamilyContactView(
                        c.Id, "protected", MaskPhone(other.Phone), c.Relationship,
                        c.AlertsEnabled, c.ConsentAt.HasValue, c.CreatedAt));
                }
            }
        }
        return views;
    }

    public Task DeleteContactAsync(Guid userId, Guid contactId, CancellationToken cancellationToken = default)
    {
        if (_contacts.TryGetValue(contactId, out var c) &&
            (c.ProtectorUserId == userId || c.ProtectedUserId == userId))
        {
            _contacts.TryRemove(contactId, out _);
        }
        return Task.CompletedTask;
    }

    internal IEnumerable<FamilyContact> GetProtectorsForProtected(Guid protectedUserId) =>
        _contacts.Values.Where(c => c.ProtectedUserId == protectedUserId && c.ConsentAt.HasValue && c.AlertsEnabled);

    public Task<IReadOnlyList<Guid>> GetProtectorUserIdsAsync(Guid protectedUserId, CancellationToken cancellationToken = default) =>
        Task.FromResult<IReadOnlyList<Guid>>(GetProtectorsForProtected(protectedUserId).Select(c => c.ProtectorUserId).ToList());

    private static string MaskPhone(string phone) =>
        phone.Length > 4 ? new string('*', phone.Length - 4) + phone[^4..] : "****";
}

public sealed class FamilyAlertDispatcher : IFamilyAlertDispatcher
{
    public const int AlertThresholdScore = 80;

    private readonly IFamilyService _family;
    private readonly IUserRepository _users;
    private readonly IDeviceTokenStore _tokens;
    private readonly IFcmPushSender _push;
    private readonly ILogger<FamilyAlertDispatcher> _logger;

    public FamilyAlertDispatcher(
        IFamilyService family,
        IUserRepository users,
        IDeviceTokenStore tokens,
        IFcmPushSender push,
        ILogger<FamilyAlertDispatcher> logger)
    {
        _family = family;
        _users = users;
        _tokens = tokens;
        _push = push;
        _logger = logger;
    }

    public async Task DispatchHighRiskAlertsAsync(Guid protectedUserId, CheckResult result, CheckType checkType, CancellationToken cancellationToken = default)
    {
        if (result.RiskScore < AlertThresholdScore) return;

        var protectedUser = await _users.GetByIdAsync(protectedUserId, cancellationToken);
        if (protectedUser is null) return;

        var protectorIds = await _family.GetProtectorUserIdsAsync(protectedUserId, cancellationToken);
        foreach (var protectorId in protectorIds)
        {
            var token = await _tokens.GetFcmTokenAsync(protectorId, cancellationToken);
            var protector = await _users.GetByIdAsync(protectorId, cancellationToken);
            var locale = protector?.Locale ?? "en";
            var message = BuildMessage(locale, protectedUser.Phone, result, checkType);

            if (string.IsNullOrWhiteSpace(token))
            {
                _logger.LogInformation(
                    "Family alert (no FCM token): protector={ProtectorId} risk={Risk} type={Type}",
                    protectorId, result.RiskLevel, checkType);
                continue;
            }

            await _push.SendAsync(token, message, cancellationToken);
            _logger.LogInformation(
                "Family alert sent to protector {ProtectorId} for protected {ProtectedId}",
                protectorId, protectedUserId);
        }
    }

    public static FamilyPushMessage BuildMessage(string locale, string protectedPhone, CheckResult result, CheckType checkType)
    {
        var masked = protectedPhone.Length > 4
            ? new string('*', protectedPhone.Length - 4) + protectedPhone[^4..]
            : "****";
        var level = result.RiskLevel.ToString().ToLowerInvariant();
        var hi = locale.StartsWith("hi", StringComparison.OrdinalIgnoreCase);

        var title = hi ? "Digital Guardian — parivar alert" : "Digital Guardian — family alert";
        var body = hi
            ? $"{masked} par ek {level} jokhim check hua ({checkType.ToString().ToLowerInvariant()}). Sandesh share nahi kiya gaya."
            : $"{masked} ran a {level} risk check ({checkType.ToString().ToLowerInvariant()}). Message content was not shared.";

        return new FamilyPushMessage(title, body, new Dictionary<string, string>
        {
            ["type"] = "family_alert",
            ["risk_level"] = level,
            ["risk_score"] = result.RiskScore.ToString(),
            ["check_type"] = checkType.ToString().ToLowerInvariant(),
            ["check_id"] = result.Id.ToString(),
        });
    }
}

public sealed class LoggingFcmPushSender : IFcmPushSender
{
    private readonly ILogger<LoggingFcmPushSender> _logger;

    public LoggingFcmPushSender(ILogger<LoggingFcmPushSender> logger) => _logger = logger;

    public Task SendAsync(string deviceToken, FamilyPushMessage message, CancellationToken cancellationToken = default)
    {
        _logger.LogInformation(
            "FCM push (dev): token={TokenPrefix}… title={Title} body={Body}",
            deviceToken.Length > 8 ? deviceToken[..8] : deviceToken,
            message.Title,
            message.Body);
        return Task.CompletedTask;
    }
}

public sealed class LoggingFamilyInviteSmsSender : IFamilyInviteSmsSender
{
    private readonly ILogger<LoggingFamilyInviteSmsSender> _logger;

    public LoggingFamilyInviteSmsSender(ILogger<LoggingFamilyInviteSmsSender> logger) => _logger = logger;

    public Task SendInviteAsync(string phoneE164, string inviteUrl, string relationship, CancellationToken cancellationToken = default)
    {
        _logger.LogInformation(
            "Family invite SMS (dev): to={Phone} relationship={Relationship} url={Url}",
            phoneE164,
            relationship,
            inviteUrl);
        return Task.CompletedTask;
    }
}
