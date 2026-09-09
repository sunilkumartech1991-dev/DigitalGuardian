using System.Net;
using System.Net.Http.Json;
using System.Text.Json;
using Microsoft.AspNetCore.Mvc.Testing;

namespace DigitalGuardian.Tests;

public class ApiIntegrationTests : IClassFixture<WebApplicationFactory<Program>>
{
    private readonly HttpClient _client;

    public ApiIntegrationTests(WebApplicationFactory<Program> factory) =>
        _client = factory.WithWebHostBuilder(builder =>
        {
            builder.UseSetting("ConnectionStrings:Postgres", "");
            builder.UseSetting("ConnectionStrings:Redis", "");
            builder.UseSetting("Auth:JwtSecret", "test-jwt-secret-at-least-32-characters-long");
            builder.UseSetting("Auth:DevOtp", "123456");
            builder.UseSetting("Auth:DevMode", "true");
        }).CreateClient();

    [Fact]
    public async Task Health_ReturnsPhase1Payload()
    {
        var response = await _client.GetAsync("/api/v1/health");
        response.EnsureSuccessStatusCode();

        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.Equal("2", json.GetProperty("phase").GetString());
        Assert.True(json.TryGetProperty("storage", out _));
    }

    [Fact]
    public async Task PostCheck_InvalidJson_ReturnsBadRequest()
    {
        var response = await _client.PostAsJsonAsync<object?>("/api/v1/public/checks", null);
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);
    }

    [Fact]
    public async Task PostCheck_ScamMessage_ReturnsCreatedWithScore()
    {
        var body = new
        {
            checkType = "message",
            content = "CBI officer digital arrest pay fine via UPI immediately.",
            categoryHint = "government_impersonation",
            shareBaseUrl = "http://localhost:3000"
        };

        var response = await _client.PostAsJsonAsync("/api/v1/public/checks", body);
        Assert.Equal(HttpStatusCode.Created, response.StatusCode);

        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.True(json.GetProperty("risk_score").GetInt32() >= 60);
        Assert.False(string.IsNullOrWhiteSpace(json.GetProperty("share_url").GetString()));
    }

    [Fact]
    public async Task PostCheck_TooShortContent_ReturnsBadRequest()
    {
        var body = new
        {
            checkType = "message",
            content = "hi",
            categoryHint = "general"
        };

        var response = await _client.PostAsJsonAsync("/api/v1/public/checks", body);
        Assert.Equal(HttpStatusCode.BadRequest, response.StatusCode);

        var json = await response.Content.ReadFromJsonAsync<JsonElement>();
        Assert.Equal("INVALID_REQUEST", json.GetProperty("code").GetString());
    }

    [Fact]
    public async Task GetCheck_UnknownId_ReturnsNotFound()
    {
        var response = await _client.GetAsync($"/api/v1/checks/{Guid.NewGuid()}");
        Assert.Equal(HttpStatusCode.NotFound, response.StatusCode);
    }
}
