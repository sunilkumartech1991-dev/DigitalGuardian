using System.Net.Http.Json;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace DigitalGuardian.Infrastructure;

/// <summary>
/// Sends OTP SMS via MSG91 Flow API when Auth:DevMode is false.
/// Configure Msg91:AuthKey and Msg91:TemplateId in appsettings.
/// </summary>
public sealed class Msg91SmsSender
{
    private readonly IConfiguration _config;
    private readonly ILogger<Msg91SmsSender> _logger;

    public Msg91SmsSender(IConfiguration config, ILogger<Msg91SmsSender> logger)
    {
        _config = config;
        _logger = logger;
    }

    public async Task SendOtpAsync(string phoneE164, string otp, CancellationToken cancellationToken = default)
    {
        var authKey = _config["Msg91:AuthKey"];
        var templateId = _config["Msg91:TemplateId"];
        if (string.IsNullOrWhiteSpace(authKey) || string.IsNullOrWhiteSpace(templateId))
        {
            _logger.LogWarning("MSG91 not configured — OTP generated but SMS not sent. Set Msg91:AuthKey and Msg91:TemplateId.");
            return;
        }

        var mobile = phoneE164.TrimStart('+');
        if (mobile.StartsWith("91") && mobile.Length > 10) mobile = mobile[2..];

        using var client = new HttpClient();
        using var request = new HttpRequestMessage(HttpMethod.Post, "https://control.msg91.com/api/v5/flow/")
        {
            Content = JsonContent.Create(new
            {
                template_id = templateId,
                short_url = "0",
                recipients = new[] { new { mobiles = mobile, otp } },
            }),
        };
        request.Headers.Add("authkey", authKey);

        var response = await client.SendAsync(request, cancellationToken);
        if (!response.IsSuccessStatusCode)
        {
            var body = await response.Content.ReadAsStringAsync(cancellationToken);
            _logger.LogError("MSG91 send failed: {Status} {Body}", response.StatusCode, body);
            throw new InvalidOperationException("Failed to send OTP via MSG91.");
        }

        _logger.LogInformation("MSG91 OTP sent to {Phone}", phoneE164[^4..].PadLeft(phoneE164.Length, '*'));
    }
}
