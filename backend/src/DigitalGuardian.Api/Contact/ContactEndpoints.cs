using DigitalGuardian.Core;
using DigitalGuardian.Core.Interfaces;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Logging;

namespace DigitalGuardian.Api.Contact;

public static class ContactEndpoints
{
    public static void MapContactEndpoints(this WebApplication app)
    {
        app.MapPost("/api/v1/public/contact", async (
            HttpContext http,
            ContactFormBody body,
            IContactEmailSender contactEmail,
            IRateLimitService rateLimit,
            IConfiguration config,
            CancellationToken ct) =>
        {
            if (body is null ||
                string.IsNullOrWhiteSpace(body.Name) ||
                string.IsNullOrWhiteSpace(body.Email) ||
                string.IsNullOrWhiteSpace(body.Subject) ||
                string.IsNullOrWhiteSpace(body.Message))
            {
                return Results.BadRequest(new { code = "INVALID_REQUEST", message = "All fields are required." });
            }

            var name = body.Name.Trim();
            var email = body.Email.Trim();
            var subject = body.Subject.Trim();
            var message = body.Message.Trim();

            if (name.Length > 100 || email.Length > 254 || subject.Length > 200 || message.Length > 5000)
            {
                return Results.BadRequest(new { code = "INVALID_REQUEST", message = "One or more fields are too long." });
            }

            if (!email.Contains('@', StringComparison.Ordinal) || !email.Contains('.', StringComparison.Ordinal))
            {
                return Results.BadRequest(new { code = "INVALID_REQUEST", message = "Enter a valid email address." });
            }

            var clientKey = $"contact:{http.Connection.RemoteIpAddress?.ToString() ?? "unknown"}";
            if (!await rateLimit.IsAllowedAsync(clientKey, isAuthenticated: false, ct))
            {
                return Results.Json(
                    new { code = "RATE_LIMIT_EXCEEDED", message = "Too many contact requests today. Email us directly at support@digitalfraudsafe.in." },
                    statusCode: 429);
            }

            var smtpConfigured = !string.IsNullOrWhiteSpace(config["ContactEmail:SmtpHost"]) &&
                                 !string.IsNullOrWhiteSpace(config["ContactEmail:Password"]);

            if (!smtpConfigured)
            {
                return Results.Json(
                    new
                    {
                        code = "CONTACT_EMAIL_NOT_CONFIGURED",
                        message = "Contact email is not configured yet. Please email support@digitalfraudsafe.in directly.",
                        support_email = "support@digitalfraudsafe.in",
                    },
                    statusCode: 503);
            }

            try
            {
                await contactEmail.SendAsync(new ContactFormMessage(name, email, subject, message), ct);
                await rateLimit.RecordUsageAsync(clientKey, isAuthenticated: false, ct);
                return Results.Ok(new { message = "Your message was sent. We aim to reply within 2 business days." });
            }
            catch (Exception ex)
            {
                var logger = http.RequestServices.GetRequiredService<ILoggerFactory>().CreateLogger("ContactEndpoints");
                logger.LogError(ex, "Contact email send failed for {Email}", email);
                return Results.Json(
                    new
                    {
                        code = "EMAIL_SEND_FAILED",
                        message = "We could not send your message right now. Please email support@digitalfraudsafe.in directly.",
                        support_email = "support@digitalfraudsafe.in",
                    },
                    statusCode: 502);
            }
        });
    }

    public sealed record ContactFormBody(string Name, string Email, string Subject, string Message);
}
