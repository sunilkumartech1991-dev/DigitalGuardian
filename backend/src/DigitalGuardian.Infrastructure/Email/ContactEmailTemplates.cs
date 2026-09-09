using DigitalGuardian.Core.Interfaces;

namespace DigitalGuardian.Infrastructure.Email;

public static class ContactEmailTemplates
{
    public const string AutoReplySubjectEn = "We received your message — Digital Guardian";

    public static string BuildAutoReplyPlainText(string name) =>
        $"""
        Hello {name},

        Thank you for contacting Digital Guardian (digitalfraudsafe.in).

        We have received your message and our team will review it shortly. We aim to reply within 2 business days.

        While you wait:
        • Run a free scam check at https://www.digitalfraudsafe.in
        • If you lost money or shared an OTP, call Cyber Helpline 1930 or visit https://cybercrime.gov.in immediately — we cannot recover funds, but official channels can help.

        We never ask for your OTP, UPI PIN, or passwords by email or phone. If someone claims to be us and asks for these, it is a scam.

        — Digital Guardian Support
        support@digitalfraudsafe.in
        https://www.digitalfraudsafe.in

        Digital Fraud Safety India Pvt. Ltd.
        """;

    public static string BuildAutoReplyHtml(string name) =>
        $"""
        <!DOCTYPE html>
        <html lang="en">
        <body style="font-family:Segoe UI,Arial,sans-serif;line-height:1.6;color:#1e293b;max-width:560px;margin:0 auto;padding:24px;">
          <p>Hello {System.Net.WebUtility.HtmlEncode(name)},</p>
          <p>Thank you for contacting <strong>Digital Guardian</strong> (<a href="https://www.digitalfraudsafe.in">digitalfraudsafe.in</a>).</p>
          <p>We have received your message and our team will review it shortly. We aim to reply within <strong>2 business days</strong>.</p>
          <p><strong>While you wait:</strong></p>
          <ul>
            <li>Run a free scam check at <a href="https://www.digitalfraudsafe.in">www.digitalfraudsafe.in</a></li>
            <li>If you lost money or shared an OTP, call <strong>Cyber Helpline 1930</strong> or visit <a href="https://cybercrime.gov.in">cybercrime.gov.in</a> immediately.</li>
          </ul>
          <p style="font-size:14px;color:#64748b;">We never ask for your OTP, UPI PIN, or passwords by email or phone. If someone claims to be us and asks for these, it is a scam.</p>
          <p>— Digital Guardian Support<br/>
          <a href="mailto:support@digitalfraudsafe.in">support@digitalfraudsafe.in</a></p>
          <hr style="border:none;border-top:1px solid #e2e8f0;margin:24px 0;" />
          <p style="font-size:12px;color:#94a3b8;">Digital Fraud Safety India Pvt. Ltd.</p>
        </body>
        </html>
        """;

    public static string BuildSupportInboxPlainText(ContactFormMessage message) =>
        $"""
        New contact form submission
        ===========================

        Name: {message.Name}
        Email: {message.Email}
        Category: {message.Subject}

        Message:
        {message.Message}

        ---
        Reply directly to this email to reach the sender.
        """;

    public static string BuildSupportInboxSubject(string category) => $"[Contact] {category}";
}
