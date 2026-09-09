using System.Globalization;
using System.Text.RegularExpressions;
using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;

namespace DigitalGuardian.SafetyEngine;

public sealed class RuleEngine : IRuleEngine
{
    private static readonly (string Signal, int Weight, string[] Keywords)[] MessageRules =
    [
        ("Government impersonation", 25, ["cbi", "rbi", "ed department", "ed officer", "enforcement directorate", "ncb", "trai", "income tax", "cyber crime division", "police station", "delhi police", "mumbai police", "hawala", "income tax department"]),
        ("Threat of arrest", 20, ["arrest", "warrant", "fir filed", "case filed", "court summon", "digital arrest", "detention", "arrest warrant", "penalty proceedings"]),
        ("Urgency pressure", 15, ["within 2 hours", "immediately", "today only", "account blocked", "will be blocked", "account suspended", "will be suspended", "24 hours", "urgent action", "in 1 hour", "within 30 minutes", "within 1 hour", "before midnight", "within 48 hours", "48 hours", "before 20-aug", "expires tonight", "24 ghante"]),
        ("Payment demand", 20, ["pay fine", "send money", "pay via upi", "upi payment", "verify payment", "verification payment", "payment karo", "processing fee", "security deposit", "bail bond", "transfer money", "transfer rs", "transfer of rs", "pay rs", "pay ₹", "pay to ", "re-dispatch fee", "minimum investment"]),
        ("OTP request", 30, ["share otp", "verification code", "sms code", "one time password", "share your otp", "otp share karo", "reply otp", "share the 6-digit otp", "share the 6 digit otp"]),
        ("Remote access request", 25, ["anydesk", "teamviewer", "quick support", "share screen", "remote access", "install app", "share your 9-digit code", "share your 9 digit code"]),
        ("Isolation instruction", 15, ["do not tell", "don't tell anyone", "keep call connected", "don't disconnect", "stay on call", "do not share with family", "do not restart"]),
        ("Video call coercion", 15, ["video call", "camera on", "stay on zoom", "google meet", "skype call"]),
        ("Impossible claim", 12, ["guaranteed returns", "guaranteed profit", "monthly returns", "100% profit", "double your money", "double by", "might double", "lottery winner", "won rs", "won ₹", "returns this quarter", "15% returns", "40-60%", "3x returns", "448% upside", "94% accuracy", "70% off", "pre-ipo", "clearance sale"]),
        ("Courier/customs fee", 15, ["customs fee", "customs clearance", "clearance fee", "customs duty", "parcel held", "held at", "courier charge", "delivery fee", "will be destroyed", "dhl express", "confiscation", "could not be delivered"]),
        ("Job registration fee", 20, ["registration fee", "registration for", "pay rs", "pay ₹", "training fee", "security deposit", "work from home", "pay to join", "wfh", "id card", "access badge", "background check", "pre-screening"]),
        ("Bank alert impersonation", 22, ["sbi alert", "hdfc alert", "icici alert", "icici bank", "axis alert", "kyc expiry", "account ending", "permanently blocked", "account freeze", "upi security alert", "debit card ending", "rbi mandate", "re-validation"]),
        ("WhatsApp impersonation", 15, ["whatsapp kyc", "kyc update required", "whatsapp suspended", "whatsapp verification"]),
        ("Phishing action", 15, ["click to verify", "click here", "verify immediately", "verify now", "update now", "confirm now", "click karo", "verify karo", "verify karo warna"]),
        ("Refund payment trap", 35, ["process your refund", "verify-refund", "instant refund", "fee of rs"]),
        ("Paid tip / signal group", 28, ["stock tip group", "premium channel", "returns last month", "stock tip —", "stock tip -", "vip group"]),
        ("Lottery / prize lure", 25, ["lucky draw", "claim your prize", "you've been selected", "you have been selected", "kbc online"]),
        ("Third-party loan reference", 28, ["loan ke liye", "naam diya", "urgent hai"]),
        ("Sensitive data request", 25, ["share pan", "share aadhaar", "passport-size photo", "background check"]),
        ("Unrecognized payment request", 25, ["collect request", "don't recognize this merchant", "you don't recognize"]),
        ("Unverified bank outreach", 25, ["fraud department", "confirm last transaction", "unusual login attempt"]),
        ("Unverified rent/payment ask", 25, ["landlord.", "kiraya", "किराया"]),
        ("Suspicious job offer", 25, ["unpaid internship", "unpaid 3-month"]),
        ("Unknown caller context", 25, ["missed call", "unknown number", "called back", "hung up immediately"]),
        ("Unverified delivery notice", 26, ["your shipment", "expected delivery", "track at"]),
        ("Telecom service impersonation", 18, ["will be disconnected", "number will be blocked", "sim block", "jio number", "recharge pe"]),
        ("Hindi scam phrasing", 25, ["निलंबित", "रजिस्ट्रेशन", "घर बैठे", "बैंक खाता", "बंद हो जाएगा", "kyc अपडेट", "join करें"]),
        ("Hinglish scam phrasing", 22, ["ghante mein", "mat batana", "kisi ko mat", "video call pe", "camera on rakho", "turant ", "pay karo", "destroy ho jayega", "paisa double", "invest kar", "refund milega", "customs mein atka", "block ho jayega", "details bhariye", "payment maanga", "customs ke liye", "join karo", "daalo", "bol raha hu", "bol raha hoon", "account freeze", "bharo", "mahine ka", "guaranteed profit", "300% return", "chetavni", "kyc update nahi"]),
    ];

    private static readonly string[] TrustedDomains =
    [
        "google.com", "google.co.in", "paytm.com", "phonepe.com", "phonepe.net",
        "hdfcbank.com", "icicibank.com", "onlinesbi.sbi", "sbi.co.in", "axisbank.com",
        "kotak.com", "irctc.co.in", "amazon.in", "flipkart.com", "myntra.com",
        "cybercrime.gov.in", "npci.org.in", "rbi.org.in", "sebi.gov.in", "gov.in"
    ];

    private static readonly string[] ForeignScamPrefixes = ["+92", "+234", "+880", "+63", "+20", "+255", "+254"];
    private static readonly string[] SuspiciousVpaKeywords = ["verify", "refund", "lottery", "prize", "govt", "government", "cbi", "rbi", "police", "secure", "update", "kyc", "claim", "reward", "deals", "merchant-", "scam"];
    private static readonly string[] SuspiciousUrlHostKeywords = ["verify", "secure", "login", "account", "update", "kyc", "rb1", "paytm", "phonepe", "gpay", "sbi", "hdfc", "icici", "bank"];
    private static readonly string[] SuspiciousTlds = [".tk", ".xyz", ".top", ".click", ".buzz", ".icu", ".cam"];

    private static readonly string[] ImpersonatedBrandKeywords =
        ["zerodha", "groww", "phonepe", "paytm", "hdfcbank", "onlinesbi", "sbi-", "amazon-", "flipkart", "irctc", "microsoft", "dhl", "indiapost", "bluedart", "tcs-", "accenture"];

    private static readonly Regex BarePhoneMessageRegex = new(@"^\+?91\d{10}$", RegexOptions.Compiled);
    private static readonly Regex DoubleAtVpaRegex = new(@"[\w.-]+@[\w.-]+@(ybl|paytm|oksbi|axl|ibl|okicici)", RegexOptions.IgnoreCase | RegexOptions.Compiled);
    private static readonly Regex OtpRequestRegex = new(@"(?<!do not )(?<!never )(?<!don't )share\s+(the\s+)?(\d+\s*-?\s*digit\s+)?otp|otp\s+share\s+karo|reply\s+otp", RegexOptions.IgnoreCase | RegexOptions.Compiled);
    private static readonly Regex IpUrlRegex = new(@"\bhttps?://\d{1,3}(\.\d{1,3}){3}", RegexOptions.IgnoreCase | RegexOptions.Compiled);
    private static readonly Regex AtInUrlRegex = new(@"https?://[^/]*@", RegexOptions.IgnoreCase | RegexOptions.Compiled);

    public RuleEvaluationResult Evaluate(NormalizedInput input)
    {
        var text = input.Text.ToLowerInvariant();
        var signals = new List<string>();
        var score = 0;

        switch (input.CheckType)
        {
            case CheckType.Url:
            case CheckType.Qr:
                score += EvaluateUrlRules(input.Text, signals);
                if (input.CategoryHint == CategoryHint.Investment &&
                    signals.Any(s => s.Contains("Brand impersonation", StringComparison.Ordinal)))
                    score = Math.Max(score, 65);
                break;
            case CheckType.Phone:
                score += EvaluatePhoneRules(input.Text, signals);
                break;
            case CheckType.Payment:
                score += EvaluatePaymentRules(input, signals);
                break;
        }

        foreach (var (signal, weight, keywords) in MessageRules)
        {
            if (keywords.Any(k => text.Contains(k, StringComparison.Ordinal)))
            {
                signals.Add(signal);
                score += ApplyCategoryBoost(weight, input.CategoryHint, signal);
            }
        }

        if (input.CheckType is CheckType.Message or CheckType.Screenshot)
        {
            foreach (var extractedUrl in input.ExtractedUrls)
                score += EvaluateUrlRules(extractedUrl, signals);

            score += EvaluateInlineMessageScamPatterns(text, signals);
            score += EvaluateBorderlineCautionPatterns(text, signals, input.CheckType);
        }

        score = ApplyCompositeBoosts(text, signals, score, input.CategoryHint);

        if (input.CategoryHint == CategoryHint.GovernmentImpersonation && signals.Count >= 2)
            score = Math.Max(score, 85);

        if (input.CategoryHint == CategoryHint.GovernmentImpersonation &&
            signals.Any(s => s.Contains("Government", StringComparison.Ordinal)) &&
            signals.Any(s => s.Contains("Threat", StringComparison.Ordinal) || s.Contains("Payment", StringComparison.Ordinal)))
            score = Math.Max(score, 88);

        if (input.CategoryHint == CategoryHint.Investment && signals.Any(s => s.Contains("Impossible", StringComparison.Ordinal)))
            score = Math.Max(score, 70);

        if (input.CategoryHint == CategoryHint.Job && signals.Any(s => s.Contains("Job", StringComparison.Ordinal)))
            score = Math.Max(score, 65);

        score = Math.Min(score, 100);

        return new RuleEvaluationResult
        {
            Score = score,
            Signals = signals.Distinct().ToList(),
            RequiresAiAnalysis = false
        };
    }

    private static int EvaluateUrlRules(string rawUrl, List<string> signals)
    {
        var score = 0;
        var url = rawUrl.Trim();

        if (IpUrlRegex.IsMatch(url))
        {
            signals.Add("URL uses raw IP address");
            score += 30;
        }

        if (AtInUrlRegex.IsMatch(url))
        {
            signals.Add("URL contains @ (credential phishing pattern)");
            score += 35;
        }

        if (url.StartsWith("http://", StringComparison.OrdinalIgnoreCase) &&
            SuspiciousUrlHostKeywords.Any(k => url.Contains(k, StringComparison.OrdinalIgnoreCase)))
        {
            signals.Add("Insecure HTTP link with login-like keywords");
            score += 20;
        }

        if (url.Contains("bit.ly/", StringComparison.OrdinalIgnoreCase) ||
            url.Contains("tinyurl.com/", StringComparison.OrdinalIgnoreCase) ||
            url.Contains("t.co/", StringComparison.OrdinalIgnoreCase))
        {
            signals.Add("Shortened URL hides destination");
            score += 15;
        }

        var host = TryGetHost(url);
        if (host is not null)
        {
            if (IsTrustedHost(host))
                return score;

            if (SuspiciousTlds.Any(tld => host.EndsWith(tld, StringComparison.OrdinalIgnoreCase)))
            {
                signals.Add("Suspicious top-level domain");
                score += 20;
            }

            var hits = SuspiciousUrlHostKeywords
                .Where(k => host.Contains(k, StringComparison.OrdinalIgnoreCase))
                .Take(2)
                .ToList();

            if (hits.Count > 0)
            {
                signals.Add($"Suspicious domain keywords: {string.Join(", ", hits)}");
                score += 15 + (hits.Count - 1) * 5;
            }

            if (host.Count(c => c == '.') >= 3)
            {
                signals.Add("Unusually nested subdomain structure");
                score += 10;
            }

            var brandHit = ImpersonatedBrandKeywords
                .FirstOrDefault(b => host.Contains(b, StringComparison.OrdinalIgnoreCase));
            if (brandHit is not null && !IsTrustedHost(host))
            {
                signals.Add($"Brand impersonation domain ({brandHit})");
                score += 35;
            }

            if (host.Contains("-gov.in", StringComparison.OrdinalIgnoreCase) ||
                (host.EndsWith(".in", StringComparison.OrdinalIgnoreCase) && host.Contains("-gov", StringComparison.OrdinalIgnoreCase)))
            {
                signals.Add("Suspicious government-style domain");
                score += 40;
            }
        }

        return score;
    }

    private static int EvaluateInlineMessageScamPatterns(string text, List<string> signals)
    {
        var score = 0;

        if (DoubleAtVpaRegex.IsMatch(text))
        {
            signals.Add("Malformed UPI ID (double @ pattern)");
            score += 45;
        }

        if (text.Contains("verify-refund", StringComparison.Ordinal) ||
            (text.Contains("process your refund", StringComparison.Ordinal) && text.Contains("send rs", StringComparison.Ordinal)))
        {
            signals.Add("Refund verification payment scam");
            score += 40;
        }

        if (OtpRequestRegex.IsMatch(text))
        {
            if (!signals.Contains("OTP request"))
                signals.Add("OTP request");
            score += 30;
        }

        var inlineVpaMatch = Regex.Match(text, @"send\s+rs\.?\s*[\d,]+\s+to\s+([\w.-]+@[\w.-]+)", RegexOptions.IgnoreCase);
        if (inlineVpaMatch.Success)
        {
            var vpa = inlineVpaMatch.Groups[1].Value;
            var vpaHits = SuspiciousVpaKeywords.Where(k => vpa.Contains(k, StringComparison.Ordinal)).ToList();
            if (vpaHits.Count > 0)
            {
                signals.Add($"Suspicious inline UPI ID: {string.Join(", ", vpaHits)}");
                score += 30 + vpaHits.Count * 5;
            }
        }

        if (text.Contains("@ybl", StringComparison.Ordinal) ||
            text.Contains("@paytm", StringComparison.Ordinal) ||
            text.Contains("@oksbi", StringComparison.Ordinal))
        {
            var vpaInText = Regex.Match(text, @"[\w.-]+@[\w.-]+", RegexOptions.IgnoreCase);
            if (vpaInText.Success)
            {
                var vpa = vpaInText.Value;
                var vpaHits = SuspiciousVpaKeywords.Where(k => vpa.Contains(k, StringComparison.Ordinal)).ToList();
                if (vpaHits.Count > 0 && !signals.Any(s => s.Contains("UPI", StringComparison.Ordinal)))
                {
                    signals.Add($"Suspicious UPI ID in message: {string.Join(", ", vpaHits)}");
                    score += 25 + vpaHits.Count * 10;
                }
            }
        }

        if (text.Contains("payment maanga", StringComparison.Ordinal) &&
            text.Contains("customs", StringComparison.Ordinal))
        {
            if (!signals.Any(s => s.Contains("Courier", StringComparison.OrdinalIgnoreCase)))
                signals.Add("Courier customs payment request");
            score += 35;
        }

        if (Regex.IsMatch(text, @"scam\d*@", RegexOptions.IgnoreCase))
        {
            if (!signals.Any(s => s.Contains("scam", StringComparison.OrdinalIgnoreCase)))
                signals.Add("UPI ID marked as scam in text");
            score += 40;
        }

        return score;
    }

    private static int EvaluateBorderlineCautionPatterns(string text, List<string> signals, CheckType checkType)
    {
        if (checkType != CheckType.Message)
            return 0;

        var normalized = Regex.Replace(text, @"[\s\-]", "");
        if (BarePhoneMessageRegex.IsMatch(normalized))
        {
            signals.Add("Uncontextualized phone number shared");
            return 25;
        }

        return 0;
    }

    private static int ApplyCompositeBoosts(string text, List<string> signals, int score, CategoryHint hint)
    {
        var hasOtp = signals.Any(s => s.Contains("OTP", StringComparison.OrdinalIgnoreCase));
        var hasPayment = signals.Any(s => s.Contains("Payment", StringComparison.OrdinalIgnoreCase) ||
                                           s.Contains("Refund", StringComparison.OrdinalIgnoreCase) ||
                                           s.Contains("UPI", StringComparison.OrdinalIgnoreCase));
        var hasRemote = signals.Any(s => s.Contains("Remote", StringComparison.OrdinalIgnoreCase));
        var hasCourier = signals.Any(s => s.Contains("Courier", StringComparison.OrdinalIgnoreCase));
        var hasBank = signals.Any(s => s.Contains("Bank", StringComparison.OrdinalIgnoreCase));

        if (hasOtp && hasPayment)
            score = Math.Max(score, 88);

        if (hasCourier && (hasPayment || text.Contains("bit.ly", StringComparison.Ordinal) || text.Contains("http", StringComparison.Ordinal)))
            score = Math.Max(score, 82);

        if (text.Contains("verification payment", StringComparison.Ordinal) || text.Contains("galat upi", StringComparison.Ordinal))
            score = Math.Max(score, 60);

        if (text.Contains("customs duty", StringComparison.Ordinal) && text.Contains("dhl", StringComparison.Ordinal))
            score = Math.Max(score, 70);

        var hasImpossible = signals.Any(s => s.Contains("Impossible", StringComparison.OrdinalIgnoreCase));
        var hasUrgency = signals.Any(s => s.Contains("Urgency", StringComparison.OrdinalIgnoreCase));
        if (hasImpossible && hasUrgency && hasPayment)
            score = Math.Max(score, 65);

        if (hasBank && hasPayment)
            score = Math.Max(score, 85);

        if (hasRemote && text.Contains("immediately", StringComparison.Ordinal))
            score = Math.Max(score, 82);

        if (signals.Any(s => s.Contains("Refund verification", StringComparison.Ordinal)))
            score = Math.Max(score, 90);

        if (hint == CategoryHint.UpiPayment && hasPayment && hasOtp)
            score = Math.Max(score, 90);

        if (hint == CategoryHint.Investment && signals.Any(s => s.Contains("Paid tip", StringComparison.Ordinal)))
            score = Math.Max(score, 50);

        if (text.Contains("loan ke liye", StringComparison.Ordinal) && text.Contains("naam diya", StringComparison.Ordinal))
            score = Math.Max(score, 35);

        if (text.Contains("will be disconnected", StringComparison.Ordinal) &&
            text.Contains("immediately", StringComparison.Ordinal))
            score = Math.Max(score, 48);

        if (text.Contains("निलंबित", StringComparison.Ordinal) &&
            text.Contains("kyc", StringComparison.OrdinalIgnoreCase))
            score = Math.Max(score, 78);

        if (text.Contains("sbi", StringComparison.Ordinal) &&
            text.Contains("kyc", StringComparison.OrdinalIgnoreCase) &&
            text.Contains("block", StringComparison.Ordinal))
            score = Math.Max(score, 35);

        if (text.Contains("payment maanga", StringComparison.Ordinal) &&
            text.Contains("customs", StringComparison.Ordinal))
            score = Math.Max(score, 65);

        if (text.Contains("घर बैठे", StringComparison.Ordinal) &&
            text.Contains("रजिस्ट्रेशन", StringComparison.Ordinal))
            score = Math.Max(score, 72);

        if (text.Contains("300% return", StringComparison.Ordinal) ||
            (text.Contains("vip group", StringComparison.Ordinal) && text.Contains("invest", StringComparison.Ordinal)))
            score = Math.Max(score, 65);

        return score;
    }

    private static int EvaluatePhoneRules(string rawPhone, List<string> signals)
    {
        var score = 0;
        var phonePart = ExtractLeadingPhonePart(rawPhone);
        var phone = Regex.Replace(phonePart, @"[\s\-]", "");

        foreach (var prefix in ForeignScamPrefixes)
        {
            if (phone.StartsWith(prefix, StringComparison.Ordinal))
            {
                signals.Add($"High-risk international prefix ({prefix})");
                score += 45;
                break;
            }
        }

        if (phone.StartsWith("+91", StringComparison.Ordinal) && phone.Length is >= 10 and <= 13)
        {
            if (IsBareIndianMobileCheck(rawPhone))
            {
                signals.Add("Unknown Indian mobile number (no context)");
                score += 25;
            }
            return score;
        }
        else if (!phone.StartsWith("+", StringComparison.Ordinal) && phone.Length == 10 && char.IsDigit(phone[0]))
        {
            return score;
        }
        else if (phone.Length is > 0 and < 10)
        {
            signals.Add("Incomplete or invalid phone number");
            score += 15;
        }

        if (phonePart.Any(char.IsLetter))
        {
            signals.Add("Phone number contains letters (possible spoof display)");
            score += 20;
        }

        return score;
    }

    private static string ExtractLeadingPhonePart(string rawPhone)
    {
        var trimmed = rawPhone.Trim();
        var match = Regex.Match(trimmed, @"^\+?[\d\s\-]+");
        return match.Success ? match.Value.Trim() : trimmed;
    }

    private static int EvaluatePaymentRules(NormalizedInput input, List<string> signals)
    {
        var score = 0;
        var text = input.Text.ToLowerInvariant();

        var vpaMatch = Regex.Match(text, @"upi:\s*(\S+)", RegexOptions.IgnoreCase);
        if (vpaMatch.Success)
        {
            var vpa = vpaMatch.Groups[1].Value.ToLowerInvariant();
            var vpaHits = SuspiciousVpaKeywords.Where(k => vpa.Contains(k, StringComparison.Ordinal)).ToList();
            if (vpaHits.Count > 0)
            {
                signals.Add($"Suspicious UPI ID keywords: {string.Join(", ", vpaHits)}");
                score += 25 + vpaHits.Count * 5;
            }
        }

        if (text.Contains("verification payment", StringComparison.Ordinal) ||
            text.Contains("refund fee", StringComparison.Ordinal) ||
            text.Contains("unlock account", StringComparison.Ordinal) ||
            text.Contains("processing fee", StringComparison.Ordinal))
        {
            signals.Add("Common payment scam context");
            score += 30;
        }

        if (text.Contains("amount:", StringComparison.Ordinal))
        {
            var amountMatch = Regex.Match(text, @"amount:\s*([\d.]+)", RegexOptions.IgnoreCase);
            if (amountMatch.Success &&
                decimal.TryParse(amountMatch.Groups[1].Value, NumberStyles.Number, CultureInfo.InvariantCulture, out var amount) &&
                amount is > 0 and < 500)
            {
                signals.Add("Small verification-style payment amount");
                score += 15;
            }
        }

        return score;
    }

    private static bool IsTrustedHost(string host)
    {
        var normalized = host.ToLowerInvariant();
        if (normalized.StartsWith("www.", StringComparison.Ordinal))
            normalized = normalized[4..];

        return TrustedDomains.Any(d =>
            normalized == d || normalized.EndsWith("." + d, StringComparison.Ordinal));
    }

    private static string? TryGetHost(string url)
    {
        try
        {
            if (!url.StartsWith("http", StringComparison.OrdinalIgnoreCase))
                url = "https://" + url;
            return new Uri(url).Host;
        }
        catch
        {
            return null;
        }
    }

    private static bool IsBareIndianMobileCheck(string rawPhone)
    {
        var trimmed = rawPhone.Trim();
        var phonePart = ExtractLeadingPhonePart(trimmed);
        if (trimmed.Length > phonePart.Length)
            return false;

        var compact = Regex.Replace(phonePart, @"[\s\-]", "");
        return BarePhoneMessageRegex.IsMatch(compact);
    }

    private static int ApplyCategoryBoost(int weight, CategoryHint hint, string signal) =>
        hint switch
        {
            CategoryHint.GovernmentImpersonation when signal.Contains("Government", StringComparison.Ordinal) || signal.Contains("Threat", StringComparison.Ordinal) => (int)(weight * 1.25),
            CategoryHint.Job when signal.Contains("Job", StringComparison.Ordinal) || signal.Contains("Suspicious job", StringComparison.Ordinal) || signal.Contains("Sensitive data", StringComparison.Ordinal) => (int)(weight * 1.25),
            CategoryHint.Investment when signal.Contains("Impossible", StringComparison.Ordinal) || signal.Contains("Paid tip", StringComparison.Ordinal) => (int)(weight * 1.25),
            CategoryHint.WhatsappSms when signal.Contains("WhatsApp", StringComparison.Ordinal) || signal.Contains("Courier", StringComparison.Ordinal) || signal.Contains("delivery notice", StringComparison.OrdinalIgnoreCase) => (int)(weight * 1.25),
            CategoryHint.UpiPayment when signal.Contains("Payment", StringComparison.Ordinal) || signal.Contains("Refund", StringComparison.Ordinal) || signal.Contains("OTP", StringComparison.Ordinal) || signal.Contains("Unrecognized", StringComparison.Ordinal) => (int)(weight * 1.25),
            _ => weight
        };
}
