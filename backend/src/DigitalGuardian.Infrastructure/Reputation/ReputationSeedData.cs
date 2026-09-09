namespace DigitalGuardian.Infrastructure.Reputation;

internal static class ReputationSeedData
{
    internal sealed record DomainSeed(string Domain, string RiskLevel, int ReportCount);

    internal sealed record PhoneSeed(string PhoneE164, int ReportCount, string[] ScamTypes);

    internal static readonly DomainSeed[] Domains =
    [
        new("rb1-verify.com", "high", 12),
        new("rb1-verify-account.in", "high", 18),
        new("rbii-kyc-verify.in", "high", 9),
        new("cbi-investigation.in", "critical", 24),
        new("secure-upi-pay.net", "high", 15),
        new("paytm-kyc-update.in", "high", 31),
        new("paytm-wallet-kyc.com", "high", 22),
        new("paytm-kyc-update-7308.com", "high", 14),
        new("sbi-secure-login.net", "critical", 28),
        new("sbi-kyc-update.net", "high", 19),
        new("icici-secure-kyc.net", "high", 17),
        new("indiapost-gov.in", "high", 11),
        new("dhl-india-pay.com", "high", 8),
        new("bluedart-reschedule.in", "high", 7),
        new("tcs-careers-verify.com", "high", 6),
        new("zerodha-trading-pro.net", "high", 5),
        new("kbc-winner-register.com", "high", 10),
    ];

    internal static readonly PhoneSeed[] Phones =
    [
        new("+919123456789", 14, ["government_impersonation", "payment_demand"]),
        new("+919123400001", 9, ["government_impersonation", "urgency"]),
        new("+919988776655", 6, ["investment_scam"]),
    ];
}
