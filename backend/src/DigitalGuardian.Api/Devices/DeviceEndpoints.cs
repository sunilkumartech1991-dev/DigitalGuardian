using System.Security.Claims;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Api.Auth;
using Microsoft.AspNetCore.Mvc;

namespace DigitalGuardian.Api.Devices;

public static class DeviceEndpoints
{
    public static void MapDeviceEndpoints(this WebApplication app)
    {
        app.MapPost("/api/v1/devices/fcm-token", async (
            ClaimsPrincipal principal,
            FcmTokenBody body,
            IDeviceTokenStore tokens,
            CancellationToken ct) =>
        {
            var userId = AuthSetup.GetUserId(principal);
            if (userId is null) return Results.Unauthorized();

            if (string.IsNullOrWhiteSpace(body.Token))
                return Results.BadRequest(new { code = "INVALID_TOKEN", message = "FCM token is required." });

            await tokens.SaveFcmTokenAsync(userId.Value, body.Token.Trim(), ct);
            return Results.NoContent();
        }).RequireAuthorization();
    }

    internal sealed record FcmTokenBody(string Token);
}
