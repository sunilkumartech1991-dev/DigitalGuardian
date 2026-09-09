using System.Text.RegularExpressions;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;

namespace DigitalGuardian.SafetyEngine;

public sealed class NormalizationService : INormalizationService
{
    private static readonly Regex UrlRegex = new(
        @"https?://[^\s<>""']+|www\.[^\s<>""']+|[a-z0-9][-a-z0-9]*\.(?:com|net|in|org|co)/[^\s<>""']*",
        RegexOptions.IgnoreCase | RegexOptions.Compiled);

    private static readonly Regex PhoneRegex = new(
        @"(?:\+91[\s-]?)?[6-9]\d{9}",
        RegexOptions.Compiled);

    public NormalizedInput Normalize(CheckRequest request)
    {
        var text = (request.Content ?? string.Empty).Trim();

        if (request.CheckType == CheckType.Payment && request.Payment is not null)
        {
            text = BuildPaymentText(request.Payment);
        }

        return new NormalizedInput
        {
            CheckType = request.CheckType,
            Text = text,
            CategoryHint = request.CategoryHint,
            Locale = request.Locale,
            ExtractedUrls = ExtractMatches(UrlRegex, text),
            ExtractedPhones = ExtractMatches(PhoneRegex, text)
        };
    }

    private static string BuildPaymentText(PaymentContext payment)
    {
        var parts = new List<string>();
        if (!string.IsNullOrWhiteSpace(payment.UpiId))
            parts.Add($"UPI: {payment.UpiId}");
        if (payment.Amount is not null)
            parts.Add($"Amount: {payment.Amount} {payment.Currency}");
        if (!string.IsNullOrWhiteSpace(payment.Context))
            parts.Add(payment.Context);
        return string.Join("\n", parts);
    }

    private static IReadOnlyList<string> ExtractMatches(Regex regex, string text) =>
        regex.Matches(text).Select(m => m.Value).Distinct().ToList();
}
