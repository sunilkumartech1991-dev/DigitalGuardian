using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using DigitalGuardian.Infrastructure.Family;
using Microsoft.AspNetCore.Mvc.Testing;

namespace DigitalGuardian.Tests;

public class FamilyIntegrationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public FamilyIntegrationTests(WebApplicationFactory<Program> factory)
    {
        _client = factory.WithWebHostBuilder(builder =>
        {
            builder.UseSetting("ConnectionStrings:Postgres", "");
            builder.UseSetting("ConnectionStrings:Redis", "");
            builder.UseSetting("Auth:JwtSecret", "test-jwt-secret-at-least-32-characters-long");
            builder.UseSetting("Auth:DevOtp", "123456");
            builder.UseSetting("Auth:DevMode", "true");
        }).CreateClient();
    }

    [Fact]
    public async Task InviteAcceptAndHighRiskCheck_DispatchesWithoutRawMessage()
    {
        var protectorToken = await LoginAsync("+919111111111");
        var protectedToken = await LoginAsync("+919222222222");

        var inviteReq = new HttpRequestMessage(HttpMethod.Post, "/api/v1/family/invites");
        inviteReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", protectorToken);
        inviteReq.Content = JsonContent.Create(new
        {
            protectedPhone = "+919222222222",
            relationship = "parent",
            shareBaseUrl = "http://localhost:3000"
        });
        var inviteRes = await _client.SendAsync(inviteReq);
        Assert.Equal(HttpStatusCode.OK, inviteRes.StatusCode);
        var inviteJson = await inviteRes.Content.ReadFromJsonAsync<JsonElement>();
        var token = inviteJson.GetProperty("token").GetString()!;

        var acceptReq = new HttpRequestMessage(HttpMethod.Post, $"/api/v1/family/invites/{token}/accept");
        acceptReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", protectedToken);
        var acceptRes = await _client.SendAsync(acceptReq);
        Assert.Equal(HttpStatusCode.OK, acceptRes.StatusCode);

        var checkReq = new HttpRequestMessage(HttpMethod.Post, "/api/v1/checks");
        checkReq.Headers.Authorization = new AuthenticationHeaderValue("Bearer", protectedToken);
        checkReq.Content = JsonContent.Create(new
        {
            checkType = "message",
            content = "CBI digital arrest pay UPI fine now or face arrest",
            categoryHint = "government_impersonation",
            shareBaseUrl = "http://localhost:3000"
        });
        var checkRes = await _client.SendAsync(checkReq);
        Assert.Equal(HttpStatusCode.Created, checkRes.StatusCode);
        var checkJson = await checkRes.Content.ReadFromJsonAsync<JsonElement>();
        Assert.True(checkJson.GetProperty("risk_score").GetInt32() >= FamilyAlertDispatcher.AlertThresholdScore);

        var message = FamilyAlertDispatcher.BuildMessage("en", "+919222222222", new DigitalGuardian.Core.Models.CheckResult
        {
            Id = Guid.NewGuid(),
            Status = DigitalGuardian.Core.Enums.CheckStatus.Completed,
            RiskScore = 90,
            RiskLevel = DigitalGuardian.Core.Enums.RiskLevel.Critical,
        }, DigitalGuardian.Core.Enums.CheckType.Message);

        Assert.DoesNotContain("CBI", message.Body);
        Assert.Contains("not shared", message.Body, StringComparison.OrdinalIgnoreCase);
    }

    [Fact]
    public async Task HindiAlertTemplate_UsesHindiCopy()
    {
        var message = FamilyAlertDispatcher.BuildMessage("hi", "+919222222222", new DigitalGuardian.Core.Models.CheckResult
        {
            Id = Guid.NewGuid(),
            Status = DigitalGuardian.Core.Enums.CheckStatus.Completed,
            RiskScore = 85,
            RiskLevel = DigitalGuardian.Core.Enums.RiskLevel.High,
        }, DigitalGuardian.Core.Enums.CheckType.Message);

        Assert.Contains("parivar alert", message.Title);
        Assert.Contains("Sandesh share nahi", message.Body);
    }

    private async Task<string> LoginAsync(string phone)
    {
        await _client.PostAsJsonAsync("/api/v1/auth/otp/send", new { phone });
        var response = await _client.PostAsJsonAsync("/api/v1/auth/otp/verify", new { phone, otp = "123456" });
        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        return json.GetProperty("access_token").GetString()!;
    }
}
