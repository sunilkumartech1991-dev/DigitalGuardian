using System.Security.Cryptography;
using System.Text;
using DigitalGuardian.Core.Models;

namespace DigitalGuardian.Infrastructure.Persistence;

public static class ContentHasher
{
    public static string HashCheckRequest(CheckRequest request)
    {
        var sb = new StringBuilder();
        sb.Append((int)request.CheckType);
        sb.Append('|');
        sb.Append((int)request.CategoryHint);
        sb.Append('|');
        sb.Append(request.Locale);

        if (!string.IsNullOrWhiteSpace(request.Content))
            sb.Append('|').Append(request.Content.Trim());

        if (request.Payment is not null)
        {
            sb.Append('|').Append(request.Payment.UpiId ?? "");
            sb.Append('|').Append(request.Payment.Amount?.ToString() ?? "");
            sb.Append('|').Append(request.Payment.Currency);
            sb.Append('|').Append(request.Payment.Context ?? "");
        }

        return HashString(sb.ToString());
    }

    public static string HashString(string value) =>
        Convert.ToHexString(SHA256.HashData(Encoding.UTF8.GetBytes(value))).ToLowerInvariant();
}
