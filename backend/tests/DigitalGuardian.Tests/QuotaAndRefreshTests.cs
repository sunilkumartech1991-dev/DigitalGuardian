using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using DigitalGuardian.Core;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;

namespace DigitalGuardian.Tests;

public class QuotaAndRefreshTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public QuotaAndRefreshTests(WebApplicationFactory<Program> factory)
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
    public async Task Quota_AfterLogin_ReturnsTenPerMonth()
    {
        var token = await LoginAsync();
        var request = new HttpRequestMessage(HttpMethod.Get, "/api/v1/users/me/quota");
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
        var response = await _client.SendAsync(request);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);

        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.Equal(RateLimits.AuthenticatedMonthly, json.GetProperty("limit").GetInt32());
        Assert.Equal("month", json.GetProperty("period").GetString());
    }

    [Fact]
    public async Task RefreshToken_Valid_ReturnsNewTokens()
    {
        await _client.PostAsJsonAsync("/api/v1/auth/otp/send", new { phone = "9876543210" });
        var verify = await _client.PostAsJsonAsync("/api/v1/auth/otp/verify", new { phone = "9876543210", otp = "123456" });
        verify.EnsureSuccessStatusCode();
        var loginJson = await verify.Content.ReadFromJsonAsync<JsonElement>();
        var refresh = loginJson.GetProperty("refresh_token").GetString()!;

        var refreshRes = await _client.PostAsJsonAsync("/api/v1/auth/refresh", new { refreshToken = refresh });
        Assert.Equal(HttpStatusCode.OK, refreshRes.StatusCode);
        var refreshJson = await refreshRes.Content.ReadFromJsonAsync<JsonElement>();
        Assert.False(string.IsNullOrWhiteSpace(refreshJson.GetProperty("access_token").GetString()));
        Assert.False(string.IsNullOrWhiteSpace(refreshJson.GetProperty("refresh_token").GetString()));
    }

    private async Task<string> LoginAsync()
    {
        await _client.PostAsJsonAsync("/api/v1/auth/otp/send", new { phone = "9876543210" });
        var verify = await _client.PostAsJsonAsync("/api/v1/auth/otp/verify", new { phone = "9876543210", otp = "123456" });
        verify.EnsureSuccessStatusCode();
        var json = await verify.Content.ReadFromJsonAsync<JsonElement>();
        return json.GetProperty("access_token").GetString()!;
    }
}
