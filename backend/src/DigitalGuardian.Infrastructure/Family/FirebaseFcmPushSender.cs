using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Core.Models;
using FirebaseAdmin;
using FirebaseAdmin.Messaging;
using Google.Apis.Auth.OAuth2;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;

namespace DigitalGuardian.Infrastructure.Family;

/// <summary>
/// Sends family alerts via Firebase Cloud Messaging when credentials are configured.
/// </summary>
public sealed class FirebaseFcmPushSender : IFcmPushSender
{
    private readonly ILogger<FirebaseFcmPushSender> _logger;

    public FirebaseFcmPushSender(IConfiguration configuration, ILogger<FirebaseFcmPushSender> logger)
    {
        _logger = logger;

        if (FirebaseApp.DefaultInstance is not null)
            return;

        var credentialsPath = configuration["Firebase:CredentialsPath"];
        var projectId = configuration["Firebase:ProjectId"];

        if (string.IsNullOrWhiteSpace(credentialsPath) || string.IsNullOrWhiteSpace(projectId))
            throw new InvalidOperationException("Firebase FCM sender requires Firebase:CredentialsPath and Firebase:ProjectId.");

        if (!File.Exists(credentialsPath))
            throw new FileNotFoundException("Firebase service account JSON not found.", credentialsPath);

        FirebaseApp.Create(new AppOptions
        {
            Credential = GoogleCredential.FromFile(credentialsPath),
            ProjectId = projectId.Trim(),
        });

        _logger.LogInformation("Firebase Admin initialized for FCM (project {ProjectId})", projectId);
    }

    public async Task SendAsync(string deviceToken, FamilyPushMessage message, CancellationToken cancellationToken = default)
    {
        var fcmMessage = new Message
        {
            Token = deviceToken,
            Notification = new Notification
            {
                Title = message.Title,
                Body = message.Body,
            },
            Data = message.Data.ToDictionary(static pair => pair.Key, static pair => pair.Value),
            Android = new AndroidConfig
            {
                Priority = Priority.High,
                Notification = new AndroidNotification
                {
                    ChannelId = "family_alerts",
                },
            },
        };

        var messageId = await FirebaseMessaging.DefaultInstance.SendAsync(fcmMessage, cancellationToken);
        _logger.LogInformation("FCM push sent: id={MessageId} type={Type}", messageId, message.Data.GetValueOrDefault("type"));
    }
}
