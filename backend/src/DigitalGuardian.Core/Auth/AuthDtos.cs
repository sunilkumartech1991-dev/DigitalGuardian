namespace DigitalGuardian.Core.Auth;

public sealed record OtpSendRequest(string Phone);

public sealed record OtpVerifyRequest(string Phone, string Otp);

public sealed record AuthTokenResponse(
    string AccessToken,
    string RefreshToken,
    int ExpiresIn,
    UserProfile User);

public sealed record UserProfile(
    Guid Id,
    string Phone,
    string Tier,
    string Locale);

public sealed record RefreshTokenRequest(string RefreshToken);
