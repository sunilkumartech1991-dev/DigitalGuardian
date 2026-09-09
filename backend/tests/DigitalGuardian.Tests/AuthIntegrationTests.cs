using System.Net;
using System.Net.Http.Headers;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc.Testing;
using Microsoft.Extensions.Configuration;

namespace DigitalGuardian.Tests;

public class AuthIntegrationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public AuthIntegrationTests(WebApplicationFactory<Program> factory)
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
    public async Task OtpVerify_ValidDevOtp_ReturnsTokens()
    {
        await _client.PostAsJsonAsync("/api/v1/auth/otp/send", new { phone = "+919876543210" });

        var response = await _client.PostAsJsonAsync("/api/v1/auth/otp/verify", new
        {
            phone = "+919876543210",
            otp = "123456"
        });

        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.True(json.TryGetProperty("access_token", out var access) || json.TryGetProperty("accessToken", out access));
        Assert.False(string.IsNullOrWhiteSpace(access.GetString()));
    }

    [Fact]
    public async Task UsersMe_WithToken_ReturnsProfile()
    {
        var token = await LoginAsync();
        var request = new HttpRequestMessage(HttpMethod.Get, "/api/v1/users/me");
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
        var response = await _client.SendAsync(request);
        Assert.Equal(HttpStatusCode.OK, response.StatusCode);
    }

    [Fact]
    public async Task AuthenticatedCheck_WithToken_ReturnsCreated()
    {
        var token = await LoginAsync();
        var request = new HttpRequestMessage(HttpMethod.Post, "/api/v1/checks");
        request.Headers.Authorization = new AuthenticationHeaderValue("Bearer", token);
        request.Content = JsonContent.Create(new
        {
            checkType = "message",
            content = "CBI digital arrest pay UPI fine now",
            categoryHint = "government_impersonation",
            shareBaseUrl = "http://localhost:3000"
        });

        var response = await _client.SendAsync(request);
        if (response.StatusCode != HttpStatusCode.Created)
        {
            var body = await response.Content.ReadAsStringAsync();
            Assert.Fail($"Expected Created but got {response.StatusCode}: {body}");
        }
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);
    }

    [Fact]
    public async Task AuthenticatedCheck_WithoutToken_ReturnsUnauthorized()
    {
        var response = await _client.PostAsJsonAsync("/api/v1/checks", new
        {
            checkType = "message",
            content = "test message for auth",
            shareBaseUrl = "http://localhost:3000"
        });
        Assert.Equal(HttpStatusCode.Unauthorized, response.StatusCode);
    }

    private async Task<string> LoginAsync()
    {
        await _client.PostAsJsonAsync("/api/v1/auth/otp/send", new { phone = "9876543210" });
        var verify = await _client.PostAsJsonAsync("/api/v1/auth/otp/verify", new { phone = "9876543210", otp = "123456" });
        verify.EnsureSuccessStatusCode();
        var json = await verify.Content.ReadFromJsonAsync<JsonElement>();
        if (json.TryGetProperty("access_token", out var tokenProp) || json.TryGetProperty("accessToken", out tokenProp))
            return tokenProp.GetString()!;
        throw new InvalidOperationException(await verify.Content.ReadAsStringAsync());
    }
}
