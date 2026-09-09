using DigitalGuardian.Core.Interfaces;
using MailKit.Net.Smtp;
using MailKit.Security;
using Microsoft.Extensions.Configuration;
using Microsoft.Extensions.Logging;
using MimeKit;

namespace DigitalGuardian.Infrastructure.Email;

public sealed class ContactEmailOptions
{
    public const string SectionName = "ContactEmail";

    public string FromAddress { get; set; } = "support@digitalfraudsafe.in";
    public string FromName { get; set; } = "Digital Guardian";
    public string ToAddress { get; set; } = "support@digitalfraudsafe.in";
    public string SmtpHost { get; set; } = "";
    public int SmtpPort { get; set; } = 587;
    public bool UseSsl { get; set; } = true;
    public string Username { get; set; } = "";
    public string Password { get; set; } = "";
    public bool SendWelcomeAutoReply { get; set; } = true;
}

public sealed class SmtpContactEmailSender : IContactEmailSender
{
    private readonly ContactEmailOptions _options;
    private readonly ILogger<SmtpContactEmailSender> _logger;

    public SmtpContactEmailSender(IConfiguration configuration, ILogger<SmtpContactEmailSender> logger)
    {
        _logger = logger;
        _options = configuration.GetSection(ContactEmailOptions.SectionName).Get<ContactEmailOptions>()
            ?? new ContactEmailOptions();
    }

    public async Task SendAsync(ContactFormMessage message, CancellationToken cancellationToken = default)
    {
        await SendInternalAsync(
            to: _options.ToAddress,
            replyToName: message.Name,
            replyToAddress: message.Email,
            subject: ContactEmailTemplates.BuildSupportInboxSubject(message.Subject),
            plainBody: ContactEmailTemplates.BuildSupportInboxPlainText(message),
            htmlBody: null,
            cancellationToken);

        _logger.LogInformation("Contact form email sent to {To} from {Email}", _options.ToAddress, message.Email);

        if (_options.SendWelcomeAutoReply)
        {
            await SendInternalAsync(
                to: message.Email,
                replyToName: _options.FromName,
                replyToAddress: _options.FromAddress,
                subject: ContactEmailTemplates.AutoReplySubjectEn,
                plainBody: ContactEmailTemplates.BuildAutoReplyPlainText(message.Name),
                htmlBody: ContactEmailTemplates.BuildAutoReplyHtml(message.Name),
                cancellationToken);

            _logger.LogInformation("Contact welcome auto-reply sent to {Email}", message.Email);
        }
    }

    private async Task SendInternalAsync(
        string to,
        string replyToName,
        string replyToAddress,
        string subject,
        string plainBody,
        string? htmlBody,
        CancellationToken cancellationToken)
    {
        var mime = new MimeMessage();
        mime.From.Add(new MailboxAddress(_options.FromName, _options.FromAddress));
        mime.To.Add(MailboxAddress.Parse(to));
        mime.ReplyTo.Add(new MailboxAddress(replyToName, replyToAddress));
        mime.Subject = subject;

        var builder = new BodyBuilder();
        if (htmlBody is not null)
        {
            builder.HtmlBody = htmlBody;
            builder.TextBody = plainBody;
        }
        else
        {
            builder.TextBody = plainBody;
        }

        mime.Body = builder.ToMessageBody();

        using var client = new SmtpClient();
        var secureSocketOptions = ResolveSecureSocketOptions(_options.SmtpPort, _options.UseSsl);

        try
        {
            await client.ConnectAsync(_options.SmtpHost, _options.SmtpPort, secureSocketOptions, cancellationToken);
            await client.AuthenticateAsync(_options.Username, _options.Password, cancellationToken);
            await client.SendAsync(mime, cancellationToken);
            await client.DisconnectAsync(true, cancellationToken);
        }
        catch (Exception ex)
        {
            _logger.LogError(
                ex,
                "SMTP send failed via {Host}:{Port} ({SecureMode}) as {User}",
                _options.SmtpHost,
                _options.SmtpPort,
                secureSocketOptions,
                _options.Username);
            throw;
        }
    }

    private static SecureSocketOptions ResolveSecureSocketOptions(int port, bool useSsl)
    {
        if (!useSsl)
            return SecureSocketOptions.None;

        return port switch
        {
            465 => SecureSocketOptions.SslOnConnect,
            587 => SecureSocketOptions.StartTls,
            _ => SecureSocketOptions.Auto,
        };
    }
}

public sealed class LoggingContactEmailSender : IContactEmailSender
{
    private readonly ContactEmailOptions _options;
    private readonly ILogger<LoggingContactEmailSender> _logger;

    public LoggingContactEmailSender(IConfiguration configuration, ILogger<LoggingContactEmailSender> logger)
    {
        _logger = logger;
        _options = configuration.GetSection(ContactEmailOptions.SectionName).Get<ContactEmailOptions>()
            ?? new ContactEmailOptions();
    }

    public Task SendAsync(ContactFormMessage message, CancellationToken cancellationToken = default)
    {
        _logger.LogInformation(
            "Contact form (SMTP not configured): to={To} from={Name} <{Email}> subject={Subject} body={BodyPreview}",
            _options.ToAddress,
            message.Name,
            message.Email,
            message.Subject,
            message.Message.Length > 120 ? message.Message[..120] + "…" : message.Message);
        return Task.CompletedTask;
    }
}
