using System.Security.Claims;
using DigitalGuardian.Core;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using DigitalGuardian.Api.Auth;
using Microsoft.AspNetCore.Mvc;

namespace DigitalGuardian.Api.Family;

public static class FamilyEndpoints
{
    public static void MapFamilyEndpoints(this WebApplication app)
    {
        app.MapGet("/api/v1/family/contacts", async (
            ClaimsPrincipal principal,
            IFamilyService family,
            CancellationToken ct) =>
        {
            var userId = AuthSetup.GetUserId(principal);
            if (userId is null) return Results.Unauthorized();
            var items = await family.ListContactsAsync(userId.Value, ct);
            return Results.Ok(new { items });
        }).RequireAuthorization();

        app.MapPost("/api/v1/family/invites", async (
            ClaimsPrincipal principal,
            CreateInviteBody body,
            IFamilyService family,
            IFamilyInviteSmsSender inviteSms,
            IConfiguration config,
            CancellationToken ct) =>
        {
            var userId = AuthSetup.GetUserId(principal);
            if (userId is null) return Results.Unauthorized();

            if (string.IsNullOrWhiteSpace(body.ProtectedPhone))
                return Results.BadRequest(new { code = "INVALID_PHONE", message = "Protected phone is required." });
            if (string.IsNullOrWhiteSpace(body.Relationship))
                return Results.BadRequest(new { code = "INVALID_RELATIONSHIP", message = "Relationship is required." });

            var shareBase = body.ShareBaseUrl?.TrimEnd('/')
                ?? config["Family:InviteBaseUrl"]
                ?? "https://www.digitalfraudsafe.in";

            try
            {
                var invite = await family.CreateInviteAsync(
                    userId.Value, body.ProtectedPhone, body.Relationship, shareBase, ct);
                var url = $"{shareBase}/invite/{invite.Token}";
                await inviteSms.SendInviteAsync(invite.ProtectedPhoneE164, url, invite.Relationship, ct);
                return Results.Ok(new
                {
                    token = invite.Token,
                    invite_url = url,
                    expires_at = invite.ExpiresAt,
                });
            }
            catch (ArgumentException ex)
            {
                return Results.BadRequest(new { code = "INVALID_PHONE", message = ex.Message });
            }
        }).RequireAuthorization();

        app.MapGet("/api/v1/family/invites/{token}", async (
            string token,
            IFamilyService family,
            CancellationToken ct) =>
        {
            var preview = await family.GetInvitePreviewAsync(token, ct);
            return preview is null
                ? Results.NotFound()
                : Results.Ok(preview);
        });

        app.MapPost("/api/v1/family/invites/{token}/accept", async (
            string token,
            ClaimsPrincipal principal,
            IFamilyService family,
            CancellationToken ct) =>
        {
            var userId = AuthSetup.GetUserId(principal);
            if (userId is null) return Results.Unauthorized();

            try
            {
                var contact = await family.AcceptInviteAsync(token, userId.Value, ct);
                return Results.Ok(new
                {
                    id = contact.Id,
                    relationship = contact.Relationship,
                    consent_at = contact.ConsentAt,
                });
            }
            catch (InvalidOperationException ex)
            {
                return Results.BadRequest(new { code = "INVITE_INVALID", message = ex.Message });
            }
        }).RequireAuthorization();

        app.MapDelete("/api/v1/family/contacts/{id:guid}", async (
            Guid id,
            ClaimsPrincipal principal,
            IFamilyService family,
            CancellationToken ct) =>
        {
            var userId = AuthSetup.GetUserId(principal);
            if (userId is null) return Results.Unauthorized();
            await family.DeleteContactAsync(userId.Value, id, ct);
            return Results.NoContent();
        }).RequireAuthorization();
    }

    internal sealed record CreateInviteBody(string ProtectedPhone, string Relationship, string? ShareBaseUrl);
}
