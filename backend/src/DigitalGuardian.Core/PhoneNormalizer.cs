using System.Security.Cryptography;
using System.Text;
using System.Text.RegularExpressions;

namespace DigitalGuardian.Core;

public static partial class PhoneNormalizer
{
    public static bool TryNormalize(string? phone, out string e164)
    {
        e164 = "";
        if (string.IsNullOrWhiteSpace(phone))
            return false;

        var digits = DigitsOnly().Replace(phone, "");
        if (digits.Length == 10 && digits[0] is >= '6' and <= '9')
        {
            e164 = "+91" + digits;
            return true;
        }

        if (digits.StartsWith("91") && digits.Length == 12)
        {
            e164 = "+" + digits;
            return true;
        }

        if (phone.StartsWith('+') && digits.Length is >= 10 and <= 15)
        {
            e164 = "+" + digits;
            return true;
        }

        return false;
    }

    [GeneratedRegex(@"\D")]
    private static partial Regex DigitsOnly();
}

public static class OtpGenerator
{
    public static string Generate(int length = 6)
    {
        var max = (int)Math.Pow(10, length);
        var value = RandomNumberGenerator.GetInt32(0, max);
        return value.ToString($"D{length}");
    }
}
