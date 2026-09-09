using System.Security.Claims;
using DigitalGuardian.Core;
using DigitalGuardian.Core.Auth;
using DigitalGuardian.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;

namespace DigitalGuardian.Api.Auth;

public static class AuthEndpoints
{
    public static void MapAuthEndpoints(this WebApplication app)
    {
        app.MapPost("/api/v1/auth/otp/send", async (
            OtpSendBody body,
            IOtpService otp,
            CancellationToken ct) =>
        {
            if (!PhoneNormalizer.TryNormalize(body.Phone, out var phone))
                return Results.BadRequest(new { code = "INVALID_PHONE", message = "Enter a valid Indian mobile number." });

            await otp.SendAsync(phone, ct);
            return Results.NoContent();
        });

        app.MapPost("/api/v1/auth/otp/verify", async (
            OtpVerifyBody body,
            IOtpService otp,
            IUserRepository users,
            ITokenService tokens,
            IConfiguration config,
            CancellationToken ct) =>
        {
            if (!PhoneNormalizer.TryNormalize(body.Phone, out var phone))
                return Results.BadRequest(new { code = "INVALID_PHONE", message = "Enter a valid Indian mobile number." });

            if (string.IsNullOrWhiteSpace(body.Otp))
                return Results.BadRequest(new { code = "INVALID_OTP", message = "OTP is required." });

            if (!await otp.VerifyAsync(phone, body.Otp.Trim(), ct))
                return Results.Json(new { code = "OTP_INVALID", message = "Invalid or expired OTP." }, statusCode: 401);

            var user = await users.GetOrCreateByPhoneAsync(phone, ct);
            var access = tokens.CreateAccessToken(user);
            var refresh = tokens.CreateRefreshToken();
            await tokens.StoreRefreshTokenAsync(user.Id, refresh, ct);

            var expiresIn = config.GetValue("Auth:AccessTokenMinutes", 60) * 60;

            return Results.Ok(new
            {
                access_token = access,
                refresh_token = refresh,
                expires_in = expiresIn,
                user = new { id = user.Id, phone = user.Phone, tier = user.Tier, locale = user.Locale }
            });
        });

        app.MapGet("/api/v1/users/me", async (
            ClaimsPrincipal principal,
            IUserRepository users,
            CancellationToken ct) =>
        {
            var userId = AuthSetup.GetUserId(principal);
            if (userId is null) return Results.Unauthorized();

            var user = await users.GetByIdAsync(userId.Value, ct);
            return user is null
                ? Results.NotFound()
                : Results.Ok(new UserProfile(user.Id, user.Phone, user.Tier, user.Locale));
        }).RequireAuthorization();

        app.MapGet("/api/v1/users/me/quota", async (
            ClaimsPrincipal principal,
            IUserRepository users,
            IRateLimitService rateLimits,
            CancellationToken ct) =>
        {
            var userId = AuthSetup.GetUserId(principal);
            if (userId is null) return Results.Unauthorized();

            var user = await users.GetByIdAsync(userId.Value, ct);
            if (user is null) return Results.NotFound();

            var used = await rateLimits.GetUsageAsync(userId.Value.ToString(), isAuthenticated: true, ct);
            var limit = RateLimits.AuthenticatedMonthly;
            return Results.Ok(new
            {
                used,
                limit,
                remaining = Math.Max(0, limit - used),
                period = "month",
            });
        }).RequireAuthorization();

        app.MapPost("/api/v1/auth/refresh", async (
            RefreshBody body,
            ITokenService tokens,
            IUserRepository users,
            IConfiguration config,
            CancellationToken ct) =>
        {
            if (string.IsNullOrWhiteSpace(body.RefreshToken))
                return Results.BadRequest(new { code = "INVALID_REFRESH", message = "Refresh token is required." });

            var userId = await tokens.ValidateRefreshTokenAsync(body.RefreshToken.Trim(), ct);
            if (userId is null)
                return Results.Json(new { code = "REFRESH_INVALID", message = "Invalid or expired refresh token." }, statusCode: 401);

            var user = await users.GetByIdAsync(userId.Value, ct);
            if (user is null)
                return Results.NotFound();

            await tokens.RevokeRefreshTokenAsync(body.RefreshToken.Trim(), ct);
            var access = tokens.CreateAccessToken(user);
            var refresh = tokens.CreateRefreshToken();
            await tokens.StoreRefreshTokenAsync(user.Id, refresh, ct);
            var expiresIn = config.GetValue("Auth:AccessTokenMinutes", 60) * 60;

            return Results.Ok(new
            {
                access_token = access,
                refresh_token = refresh,
                expires_in = expiresIn,
                user = new { id = user.Id, phone = user.Phone, tier = user.Tier, locale = user.Locale },
            });
        });

        app.MapDelete("/api/v1/users/me", async (
            ClaimsPrincipal principal,
            IUserRepository users,
            CancellationToken ct) =>
        {
            var userId = AuthSetup.GetUserId(principal);
            if (userId is null) return Results.Unauthorized();

            await users.DeleteAsync(userId.Value, ct);
            return Results.NoContent();
        }).RequireAuthorization();
    }

    internal sealed record OtpSendBody(string Phone);
    internal sealed record OtpVerifyBody(string Phone, string Otp);
    internal sealed record RefreshBody(string RefreshToken);
}
