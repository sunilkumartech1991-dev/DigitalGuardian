using DigitalGuardian.Core.Interfaces;
using DigitalGuardian.Infrastructure.Auth;
using DigitalGuardian.Infrastructure.Email;
using DigitalGuardian.Infrastructure.Family;
using DigitalGuardian.Infrastructure.Ocr;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.DependencyInjection;
using Microsoft.Extensions.Hosting;
using Microsoft.Extensions.Logging;
using StackExchange.Redis;

namespace DigitalGuardian.Infrastructure;

public static class DependencyInjection
{
    public static IServiceCollection AddDigitalGuardianInfrastructure(this IServiceCollection services, IConfiguration configuration, IHostEnvironment? environment = null)
    {
        var postgres = configuration.GetConnectionString("Postgres");
        if (!string.IsNullOrWhiteSpace(postgres))
        {
            services.AddSingleton<ICheckRepository>(_ => new PostgresCheckRepository(postgres));
            services.AddSingleton<IFeedbackRepository>(_ => new PostgresFeedbackRepository(postgres));
            services.AddSingleton<IDatabaseHealthCheck>(_ => new PostgresCheckRepository(postgres));
            services.AddSingleton<IReputationEngine>(_ => new ReputationEngineService(postgres));
            services.AddSingleton<IUserRepository>(_ => new PostgresUserRepository(postgres));
            services.AddSingleton<IDeviceTokenStore>(_ => new PostgresDeviceTokenStore(postgres));
            services.AddSingleton<IFamilyService>(sp =>
                new PostgresFamilyService(postgres, sp.GetRequiredService<IUserRepository>()));
            services.AddHostedService<CheckRetentionHostedService>();
        }
        else
        {
            services.AddSingleton<ICheckRepository, InMemoryCheckRepository>();
            services.AddSingleton<IFeedbackRepository, InMemoryFeedbackRepository>();
            services.AddSingleton<IReputationEngine>(_ => new ReputationEngineService(null));
            services.AddSingleton<IUserRepository, InMemoryUserRepository>();
            services.AddSingleton<IDeviceTokenStore, InMemoryDeviceTokenStore>();
            services.AddSingleton<IFamilyService, InMemoryFamilyService>();
        }

        var redis = configuration.GetConnectionString("Redis");
        services.AddSingleton<Msg91SmsSender>();
        if (!string.IsNullOrWhiteSpace(redis))
        {
            services.AddSingleton<IConnectionMultiplexer>(_ => ConnectionMultiplexer.Connect(redis));
            services.AddSingleton<IRateLimitService, RedisRateLimitService>();
            services.AddSingleton<IOtpService, RedisOtpService>();
            services.AddSingleton<ITokenService>(sp =>
                new JwtTokenService(configuration, sp.GetRequiredService<IConnectionMultiplexer>()));
        }
        else
        {
            services.AddSingleton<IRateLimitService, InMemoryRateLimitService>();
            services.AddSingleton<IOtpService, InMemoryOtpService>();
            services.AddSingleton<ITokenService, InMemoryTokenService>();
        }

        services.AddSingleton<IFamilyAlertDispatcher, FamilyAlertDispatcher>();

        var firebaseProjectId = configuration["Firebase:ProjectId"];
        var firebaseCredentials = configuration["Firebase:CredentialsPath"];
        if (!string.IsNullOrWhiteSpace(firebaseProjectId) &&
            !string.IsNullOrWhiteSpace(firebaseCredentials) &&
            File.Exists(firebaseCredentials))
        {
            services.AddSingleton<IFcmPushSender, FirebaseFcmPushSender>();
        }
        else
        {
            services.AddSingleton<IFcmPushSender, LoggingFcmPushSender>();
        }

        services.AddSingleton<IFamilyInviteSmsSender, LoggingFamilyInviteSmsSender>();

        var contactSmtpHost = configuration["ContactEmail:SmtpHost"];
        var contactSmtpPassword = configuration["ContactEmail:Password"];
        if (!string.IsNullOrWhiteSpace(contactSmtpHost) && !string.IsNullOrWhiteSpace(contactSmtpPassword))
            services.AddSingleton<IContactEmailSender, SmtpContactEmailSender>();
        else
            services.AddSingleton<IContactEmailSender, LoggingContactEmailSender>();

        AddOcrServices(services, configuration, environment);

        services.AddSingleton<ScreenshotCheckProcessor>();

        return services;
    }

    private static void AddOcrServices(IServiceCollection services, IConfiguration configuration, IHostEnvironment? environment)
    {
        var configuredPath = configuration["Ocr:TessDataPath"];
        var tessDataPath = string.IsNullOrWhiteSpace(configuredPath)
            ? Path.Combine(environment?.ContentRootPath ?? Directory.GetCurrentDirectory(), "..", "..", "tessdata")
            : configuredPath;

        if (!Path.IsPathRooted(tessDataPath) && environment is not null)
            tessDataPath = Path.GetFullPath(Path.Combine(environment.ContentRootPath, tessDataPath));

        services.AddSingleton<IOcrService>(sp =>
        {
            var logger = sp.GetRequiredService<ILogger<TesseractOcrService>>();
            var ocr = new TesseractOcrService(tessDataPath, logger);
            return ocr.IsAvailable ? ocr : new UnavailableOcrService();
        });
    }
}
