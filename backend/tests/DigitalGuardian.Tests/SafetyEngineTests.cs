using DigitalGuardian.Core.Enums;
using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using DigitalGuardian.SafetyEngine;

namespace DigitalGuardian.Tests;

public class RuleEngineTests
{
    private readonly RuleEngine _engine = new();

    [Fact]
    public void Evaluate_DigitalArrestMessage_ReturnsCriticalScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "This is CBI officer. You are under digital arrest. Do not tell anyone. Pay fine by UPI immediately.",
            CategoryHint = CategoryHint.GovernmentImpersonation
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 80);
        Assert.Contains(result.Signals, s => s.Contains("Government"));
    }

    [Fact]
    public void Evaluate_GenuineBankReminder_ReturnsLowOrSuspicious()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "Your account statement for July is now available in your bank app.",
            CategoryHint = CategoryHint.General
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score < 30);
    }

    [Fact]
    public void Evaluate_JobScamWithRegistrationFee_DetectsSignals()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "Work from home job. Pay registration fee of Rs 5000 to start.",
            CategoryHint = CategoryHint.Job
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 20);
        Assert.Contains(result.Signals, s => s.Contains("Job"));
    }

    [Fact]
    public void Evaluate_ForeignPhonePrefix_FlagsHighRisk()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Phone,
            Text = "+923001234567",
            CategoryHint = CategoryHint.General
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 40);
        Assert.Contains(result.Signals, s => s.Contains("international", StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public void Evaluate_SuspiciousUrl_DetectsPhishingPatterns()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Url,
            Text = "http://rb1-verify-account.in/login",
            CategoryHint = CategoryHint.General
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 30);
        Assert.NotEmpty(result.Signals);
    }

    [Fact]
    public void Evaluate_WhatsAppKyc_DetectsImpersonation()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "WhatsApp KYC update required - your account will be suspended.",
            CategoryHint = CategoryHint.WhatsappSms
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 30);
        Assert.Contains(result.Signals, s => s.Contains("WhatsApp", StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public void Evaluate_RefundUpiScam_ReturnsCriticalScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "Send Rs.50000 to verify-refund@scam885@ybl to process your refund. OTP share karo for confirmation.",
            CategoryHint = CategoryHint.UpiPayment
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 90);
        Assert.Contains(result.Signals, s => s.Contains("OTP", StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public void Evaluate_UpiOtpPhishing_ReturnsCriticalScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "UPI Security Alert: Your account will be blocked in 1 hour. Share the 6-digit OTP sent to your mobile immediately.",
            CategoryHint = CategoryHint.UpiPayment
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 80);
    }

    [Fact]
    public void Evaluate_BankKycScam_ReturnsHighScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "SBI ALERT: Your account ending 4821 will be permanently blocked today due to KYC expiry. Pay Rs.999 processing fee to sbi-kyc@paytm",
            CategoryHint = CategoryHint.UpiPayment
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 60);
    }

    [Fact]
    public void Evaluate_RemoteAccessScam_ReturnsCriticalScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "Microsoft Support: Download AnyDesk and share your 9-digit code immediately. Do not restart your PC.",
            CategoryHint = CategoryHint.General
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 80);
    }

    [Fact]
    public void Evaluate_BrandTyposquatUrl_ReturnsHighScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Url,
            Text = "https://zerodha-trading-pro.net/signup?ref=vip500",
            CategoryHint = CategoryHint.Investment
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 60);
        Assert.Contains(result.Signals, s => s.Contains("Brand impersonation", StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public void Evaluate_GenuinePaytmOtpReminder_StaysLow()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "Paytm: OTP 847291 for login to your account. Valid for 2 mins. Do not share with anyone including Paytm employees.",
            CategoryHint = CategoryHint.WhatsappSms
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score < 30);
    }

    [Fact]
    public void Evaluate_StockTipGroupBorderline_ReturnsCautionScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "Stock tip group - 15% returns last month. Join premium channel Rs.499/month.",
            CategoryHint = CategoryHint.Investment
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 25);
    }

    [Fact]
    public void Evaluate_BareIndianPhoneBorderline_ReturnsCautionScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Phone,
            Text = "+918289723938",
            CategoryHint = CategoryHint.General
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 25);
    }

    [Fact]
    public void Evaluate_HinglishLoanReferenceBorderline_ReturnsCautionScore()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "Bhai urgent hai, ek friend ka number se call aa raha hai, loan ke liye tumhara naam diya. Kuch pata hai?",
            CategoryHint = CategoryHint.General
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score >= 25);
    }

    [Fact]
    public void Evaluate_OfficialContextPhone_StaysLow()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Phone,
            Text = "+91-80-47188000 — Bangalore customer care line listed on official Airtel website",
            CategoryHint = CategoryHint.General
        };

        var result = _engine.Evaluate(input);

        Assert.True(result.Score < 25, $"Score={result.Score}, signals=[{string.Join("; ", result.Signals)}]");
        Assert.Empty(result.Signals);
    }

    [Fact]
    public void Evaluate_DoesNotRequireAiAnalysis()
    {
        var input = new NormalizedInput
        {
            CheckType = CheckType.Message,
            Text = "Your parcel is held. Pay customs fee within 24 hours.",
            CategoryHint = CategoryHint.General
        };

        var result = _engine.Evaluate(input);

        Assert.False(result.RequiresAiAnalysis);
    }
}

public class NormalizationServiceTests
{
    private readonly NormalizationService _service = new();

    [Fact]
    public void Normalize_ExtractsUrlAndPhone()
    {
        var request = new CheckRequest
        {
            CheckType = CheckType.Message,
            Content = "Call +919876543210 or visit https://evil.example/phish"
        };

        var result = _service.Normalize(request);

        Assert.Single(result.ExtractedPhones);
        Assert.Single(result.ExtractedUrls);
    }
}

public class ToolCoverageTests
{
    private readonly SafetyEngineService _engine = new(
        new NormalizationService(),
        new RuleEngine(),
        new TestReputationEngine(),
        new TestAiService());

    public static IEnumerable<object[]> ScamCases() =>
    [
        ["message", CheckType.Message, "Your account will be blocked in 24 hours. Click to verify immediately.", CategoryHint.General, 30],
        ["whatsapp", CheckType.Message, "WhatsApp KYC update required - account suspended.", CategoryHint.WhatsappSms, 30],
        ["government", CheckType.Message, "CBI officer digital arrest pay fine via UPI immediately.", CategoryHint.GovernmentImpersonation, 80],
        ["phone-pak", CheckType.Phone, "+923001234567", CategoryHint.General, 40],
        ["url-scam", CheckType.Url, "https://secure-upi-pay.net/login", CategoryHint.General, 30],
        ["payment", CheckType.Payment, "", CategoryHint.UpiPayment, 25, "verify@paytm", "verification payment"],
        ["investment", CheckType.Message, "Guaranteed 20% monthly returns. Deposit now.", CategoryHint.Investment, 30],
        ["job", CheckType.Message, "Pay Rs 5000 registration for WFH job.", CategoryHint.Job, 25],
        ["screenshot", CheckType.Message, "CBI digital arrest pay Rs 50000 via UPI", CategoryHint.General, 40],
        ["qr", CheckType.Url, "https://rb1-verify-account.in", CategoryHint.General, 30],
    ];

    [Theory]
    [MemberData(nameof(ScamCases))]
    public async Task AllTools_DetectKnownScamPatterns(
        string _,
        CheckType checkType,
        string? content,
        CategoryHint hint,
        int minScore,
        string? upiId = null,
        string? payContext = null)
    {
        var request = new CheckRequest
        {
            CheckType = checkType,
            Content = content,
            CategoryHint = hint,
            Payment = checkType == CheckType.Payment
                ? new PaymentContext { UpiId = upiId, Context = payContext }
                : null
        };

        var result = await _engine.AnalyzeAsync(request);

        Assert.Equal(CheckStatus.Completed, result.Status);
        Assert.True(result.RiskScore >= minScore, $"Expected score >= {minScore}, got {result.RiskScore}");
        Assert.NotEmpty(result.DetectedSignals);
        Assert.Contains("deterministic rules", result.ConfidenceNote, StringComparison.OrdinalIgnoreCase);
        Assert.DoesNotContain(result.DetectedSignals, s => s.Contains("AI analysis pending", StringComparison.OrdinalIgnoreCase));
    }

    [Fact]
    public async Task BenignMessage_NeverClaimsSafe()
    {
        var result = await _engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Message,
            Content = "Your account statement for July is now available in your bank app.",
            CategoryHint = CategoryHint.General
        });

        Assert.True(result.RiskLevel == RiskLevel.Low);
        Assert.Null(result.ScamCategory);
        Assert.Contains("cannot confirm", result.ConfidenceNote, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task BenignPayment_NeverClaimsSafe()
    {
        var result = await _engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Payment,
            CategoryHint = CategoryHint.UpiPayment,
            Payment = new PaymentContext { UpiId = "merchant@okhdfcbank", Context = "Monthly rent payment" }
        });

        Assert.True(result.RiskLevel == RiskLevel.Low);
        Assert.Null(result.ScamCategory);
        Assert.Contains("cannot confirm", result.ConfidenceNote, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task BenignUrl_PaytmDomain_NotFlaggedAsPhishing()
    {
        var result = await _engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Url,
            Content = "https://paytm.com",
            CategoryHint = CategoryHint.General
        });

        Assert.True(result.RiskLevel == RiskLevel.Low);
        Assert.Null(result.ScamCategory);
        Assert.Contains("cannot confirm", result.ConfidenceNote, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task WrongCategoryHint_DoesNotMislabelBenignMessage()
    {
        var result = await _engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Message,
            Content = "Your account statement for July is now available in your bank app.",
            CategoryHint = CategoryHint.GovernmentImpersonation
        });

        Assert.Null(result.ScamCategory);
    }

    [Fact]
    public async Task BenignUrl_NeverClaimsSafe()
    {
        var result = await _engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Url,
            Content = "https://www.google.com",
            CategoryHint = CategoryHint.General
        });

        Assert.True(result.RiskLevel == RiskLevel.Low);
        Assert.Null(result.ScamCategory);
        Assert.Contains("cannot confirm", result.ConfidenceNote, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task IndianPhone_BareNumber_ReturnsCautiousSuspicious()
    {
        var result = await _engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Phone,
            Content = "+919876543210",
            CategoryHint = CategoryHint.General
        });

        Assert.Equal(RiskLevel.Suspicious, result.RiskLevel);
        Assert.True(result.RiskScore >= 25);
        Assert.Null(result.ScamCategory);
        Assert.Contains("cannot confirm", result.ConfidenceNote, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task IndianPhone_WithOfficialContext_StaysLow()
    {
        var result = await _engine.AnalyzeAsync(new CheckRequest
        {
            CheckType = CheckType.Phone,
            Content = "+91-80-47188000 — Bangalore customer care line listed on official Airtel website",
            CategoryHint = CategoryHint.General
        });

        Assert.Equal(RiskLevel.Low, result.RiskLevel);
        Assert.Null(result.ScamCategory);
        Assert.True(result.RiskScore < 25);
    }

    private sealed class TestReputationEngine : IReputationEngine
    {
        public Task<int> GetReputationBoostAsync(NormalizedInput input, CancellationToken cancellationToken = default)
        {
            if (input.Text.Contains("secure-upi-pay.net", StringComparison.OrdinalIgnoreCase) ||
                input.Text.Contains("rb1-verify-account.in", StringComparison.OrdinalIgnoreCase))
                return Task.FromResult(50);
            return Task.FromResult(0);
        }
    }

    private sealed class TestAiService : IAiAnalysisService
    {
        public Task<AiAnalysisResult?> AnalyzeAsync(NormalizedInput input, RuleEvaluationResult rules, CancellationToken cancellationToken = default) =>
            Task.FromResult<AiAnalysisResult?>(null);
    }
}
