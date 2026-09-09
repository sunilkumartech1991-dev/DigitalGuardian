using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Models;

namespace DigitalGuardian.Core.Interfaces;

public interface ISafetyEngine
{
    Task<CheckResult> AnalyzeAsync(CheckRequest request, CancellationToken cancellationToken = default);
}

public interface INormalizationService
{
    NormalizedInput Normalize(CheckRequest request);
}

public interface IRuleEngine
{
    RuleEvaluationResult Evaluate(NormalizedInput input);
}

public interface IReputationEngine
{
    Task<int> GetReputationBoostAsync(NormalizedInput input, CancellationToken cancellationToken = default);
}

public interface IAiAnalysisService
{
    Task<AiAnalysisResult?> AnalyzeAsync(NormalizedInput input, RuleEvaluationResult rules, CancellationToken cancellationToken = default);
}

public sealed record AiAnalysisResult(
    string? ScamCategory,
    IReadOnlyList<string> AdditionalSignals,
    string? Explanation);

public interface ICheckRepository
{
    Task SaveAsync(CheckResult result, CheckRequest request, Guid? userId, string? clientIpHash = null, CancellationToken cancellationToken = default);
    Task<CheckResult?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<CheckResult>> ListByUserIdAsync(Guid userId, int limit, int offset, CancellationToken cancellationToken = default);
}

public interface IFeedbackRepository
{
    Task SaveAsync(Guid checkId, FeedbackRequest feedback, CancellationToken cancellationToken = default);
}

public interface IDatabaseHealthCheck
{
    Task<bool> IsHealthyAsync(CancellationToken cancellationToken = default);
}

public interface IRateLimitService
{
    Task<bool> IsAllowedAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default);
    Task RecordUsageAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default);
    Task<int> GetUsageAsync(string clientKey, bool isAuthenticated, CancellationToken cancellationToken = default);
}

public interface IVisitorStatsService
{
    Task<VisitorStats> GetStatsAsync(CancellationToken cancellationToken = default);
    Task<VisitorStats> RecordVisitAsync(string sessionId, CancellationToken cancellationToken = default);
    Task RecordCheckCompletedAsync(CancellationToken cancellationToken = default);
}

public sealed record VisitorStats(long VisitorCount, long ChecksCompleted);

public sealed record OcrResult(string Text, bool Success, string? ErrorMessage = null);

public interface IOcrService
{
    bool IsAvailable { get; }
    Task<OcrResult> ExtractTextAsync(ReadOnlyMemory<byte> imageBytes, CancellationToken cancellationToken = default);
}

public interface IUserRepository
{
    Task<User> GetOrCreateByPhoneAsync(string phoneE164, CancellationToken cancellationToken = default);
    Task<User?> GetByIdAsync(Guid id, CancellationToken cancellationToken = default);
    Task DeleteAsync(Guid id, CancellationToken cancellationToken = default);
}

public interface IOtpService
{
    Task SendAsync(string phoneE164, CancellationToken cancellationToken = default);
    Task<bool> VerifyAsync(string phoneE164, string otp, CancellationToken cancellationToken = default);
}

public interface ITokenService
{
    string CreateAccessToken(User user);
    string CreateRefreshToken();
    Task StoreRefreshTokenAsync(Guid userId, string refreshToken, CancellationToken cancellationToken = default);
    Task<Guid?> ValidateRefreshTokenAsync(string refreshToken, CancellationToken cancellationToken = default);
    Task RevokeRefreshTokenAsync(string refreshToken, CancellationToken cancellationToken = default);
}

public interface IDeviceTokenStore
{
    Task SaveFcmTokenAsync(Guid userId, string token, CancellationToken cancellationToken = default);
    Task<string?> GetFcmTokenAsync(Guid userId, CancellationToken cancellationToken = default);
}

public interface IFamilyService
{
    Task<FamilyInvite> CreateInviteAsync(Guid protectorUserId, string protectedPhoneE164, string relationship, string shareBaseUrl, CancellationToken cancellationToken = default);
    Task<FamilyInvitePreview?> GetInvitePreviewAsync(string token, CancellationToken cancellationToken = default);
    Task<FamilyContact> AcceptInviteAsync(string token, Guid protectedUserId, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<FamilyContactView>> ListContactsAsync(Guid userId, CancellationToken cancellationToken = default);
    Task DeleteContactAsync(Guid userId, Guid contactId, CancellationToken cancellationToken = default);
    Task<IReadOnlyList<Guid>> GetProtectorUserIdsAsync(Guid protectedUserId, CancellationToken cancellationToken = default);
}

public interface IFamilyAlertDispatcher
{
    Task DispatchHighRiskAlertsAsync(Guid protectedUserId, CheckResult result, CheckType checkType, CancellationToken cancellationToken = default);
}

public interface IFcmPushSender
{
    Task SendAsync(string deviceToken, FamilyPushMessage message, CancellationToken cancellationToken = default);
}

public interface IFamilyInviteSmsSender
{
    Task SendInviteAsync(string phoneE164, string inviteUrl, string relationship, CancellationToken cancellationToken = default);
}

public sealed record ContactFormMessage(string Name, string Email, string Subject, string Message);

public interface IContactEmailSender
{
    Task SendAsync(ContactFormMessage message, CancellationToken cancellationToken = default);
}
