import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalPageLayout,
  LegalSection,
  LegalTable,
  LegalCallout,
  LegalFooterNote,
} from "@/components/layout/LegalPageLayout";
import { COMPANY_NAME, OFFICIAL_EMAIL, PORTAL_GOAL, PRODUCT_NAME, WEBSITE_DOMAIN, WEBSITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Privacy Policy — Digital Guardian",
  description:
    "Comprehensive privacy policy for Digital Guardian — what we collect, how we use it, your rights, and how we protect you.",
};

const SECTIONS = [
  { id: "introduction", title: "Introduction" },
  { id: "scope", title: "Scope & definitions" },
  { id: "collect", title: "Information we collect" },
  { id: "never", title: "What we never collect" },
  { id: "use", title: "How we use data" },
  { id: "legal-basis", title: "Legal basis" },
  { id: "automated", title: "Automated analysis" },
  { id: "retention", title: "Data retention" },
  { id: "sharing", title: "Sharing & disclosure" },
  { id: "transfers", title: "Cross-border transfers" },
  { id: "rights", title: "Your rights" },
  { id: "security", title: "Security" },
  { id: "cookies", title: "Cookies & local storage" },
  { id: "third-party", title: "Third-party services" },
  { id: "children", title: "Children & families" },
  { id: "sensitive", title: "Sensitive data" },
  { id: "breach", title: "Data breaches" },
  { id: "changes", title: "Policy changes" },
  { id: "contact", title: "Contact" },
];

export default function PrivacyPage() {
  return (
    <LegalPageLayout
      title="Privacy Policy"
      description="A clear explanation of what we collect, why we collect it, how long we keep it, and the choices you have."
      sections={SECTIONS}
      currentPath="/privacy"
      lastUpdated="20 August 2026"
    >
      <p className="dg-lead">
        <strong>{COMPANY_NAME}</strong> (&quot;Company&quot;, &quot;we&quot;, &quot;us&quot;) develops
        and operates <strong>{PRODUCT_NAME}</strong> (&quot;Digital Guardian&quot;, &quot;the
        app&quot;, &quot;the product&quot;) — free scam-checking tools and mobile applications for
        people in India. {PORTAL_GOAL} This Privacy Policy describes how we handle information when
        you use our website, APIs, and {PRODUCT_NAME} mobile apps (when available).
      </p>

      <LegalCallout variant="info">
        <p>
          <strong>Our approach:</strong> The public website uses rule-based checks, minimal
          data collection, and no advertising. We do not sell personal data or use third-party
          analytics cookies for tracking. See our <Link href="/disclaimer">Disclaimer</Link> for
          service limits.
        </p>
      </LegalCallout>

      <LegalSection id="introduction" title="1. Introduction">
        <p>
          We built Digital Guardian because scam messages, fake calls, and fraudulent payment
          requests are everyday problems — and people need fast, plain-language guidance without
          being asked for OTPs or banking passwords.
        </p>
        <p>This policy applies to:</p>
        <ul>
          <li>Visitors who browse <strong>{WEBSITE_DOMAIN}</strong> and related pages at <Link href={WEBSITE_URL}>{WEBSITE_URL}</Link></li>
          <li>Users who run free safety checks on the website</li>
          <li>People who contact us for support, feedback, or partnership inquiries</li>
          <li>Future registered users of Digital Guardian mobile apps (when launched)</li>
        </ul>
        <p>
          By using our services, you acknowledge this policy. If you do not agree, please do not
          use the service. For terms of use, see our{" "}
          <Link href="/terms">Terms of Service</Link>.
        </p>
      </LegalSection>

      <LegalSection id="scope" title="2. Scope & definitions">
        <p>For clarity, these terms are used in this policy:</p>
        <LegalTable
          headers={["Term", "Meaning"]}
          rows={[
            ["Personal data", "Information that identifies you or could reasonably be linked to you — for example an email address, phone number, or IP address combined with other data."],
            ["Check content", "Text, URLs, phone numbers, UPI details, or payment context you paste into a safety tool."],
            ["Check result", "Risk score, category, detected signals, recommended actions, and related output from our safety engine."],
            ["Anonymous user", "Someone using free web tools without creating an account."],
            ["Essential cookies / local storage", "Small files or browser storage needed for security, consent, or basic site operation — see our Cookie Policy."],
            ["Service providers", "Companies that host infrastructure, deliver email, or provide security — under contract and only for specified purposes."],
          ]}
        />
        <p>
          We are an independent consumer safety product. We are <strong>not</strong> a government
          agency, bank, law-enforcement body, or payment network.
        </p>
      </LegalSection>

      <LegalSection id="collect" title="3. Information we collect">
        <h3>3.1 When you use free check tools</h3>
        <LegalTable
          headers={["Data", "Examples", "Why we collect it"]}
          rows={[
            ["Check content you submit", "Message text, links, phone numbers, UPI ID, payment context", "To run the scam-pattern analysis and return a result"],
            ["Check result metadata", "Risk score, signals, category, result ID", "To show your result and allow share links"],
            ["Technical data", "IP address, browser user-agent, request timestamps", "Rate limiting (5 free checks/day per IP), abuse prevention, security"],
            ["Optional feedback", "Thumbs up/down on a result (when submitted)", "To improve detection rules when submitted"],
          ]}
        />
        <LegalCallout variant="neutral">
          <p>
            Check results are stored with a content hash and result metadata so share links work.
            When Postgres is enabled, anonymous results are retained for <strong>24 hours</strong>;
            registered-user history (when accounts launch) may be retained longer. Without Postgres,
            results are held in server memory until restart. Anyone with a result link may view that
            result while it remains available.
          </p>
        </LegalCallout>

        <h3>3.2 Visitor statistics (website)</h3>
        <p>
          We display aggregate visitor and check counts on the website. To avoid inflating numbers,
          we record a random session identifier in your browser&apos;s session storage and send it
          once per browser session. We store only the count of unique session IDs — not page
          browsing history. See also our{" "}
          <Link href="/cookies">Cookie Policy</Link>.
        </p>

        <h3>3.3 When you contact us</h3>
        <ul>
          <li>Name, email address, and message content you choose to send</li>
          <li>Subject category you select on the contact form</li>
          <li>Technical metadata in email headers (handled by your email provider)</li>
        </ul>

        <h3>3.4 When you create an account (planned — mobile apps)</h3>
        <p>When accounts launch, we may additionally collect:</p>
        <ul>
          <li>Phone number or email for sign-in and verification</li>
          <li>Display name (optional)</li>
          <li>Check history linked to your account (retention configurable, up to 90 days planned)</li>
          <li>Push notification token (only if you enable alerts)</li>
          <li>Trusted contact details (only with your explicit consent, for family alert features)</li>
          <li>Device type and app version for support and security</li>
        </ul>
        <p>
          We will update this policy and ask for any additional consents before enabling account
          features.
        </p>

        <h3>3.5 Information we do not intentionally collect</h3>
        <ul>
          <li>Precise GPS location (unless you explicitly grant it in a future app feature)</li>
          <li>Contacts, photos, or files from your device without a clear in-app request</li>
          <li>Call recordings or continuous microphone access</li>
          <li>Full bank account numbers typed into our forms (our payment tools ask for UPI ID/context only)</li>
        </ul>
      </LegalSection>

      <LegalSection id="never" title="4. What we never collect or ask for">
        <LegalCallout variant="warning">
          <p>
            <strong>We will never ask you for:</strong>
          </p>
        </LegalCallout>
        <ul>
          <li>UPI PIN, MPIN, or banking passwords</li>
          <li>OTP, one-time codes, or Aadhaar OTP</li>
          <li>Credit or debit card PINs or CVV</li>
          <li>Remote access to install software on your behalf</li>
          <li>Payment to &quot;verify&quot; your account on Digital Guardian (the service is free)</li>
        </ul>
        <p>
          If someone contacts you claiming to be Digital Guardian and requests any of the above,
          that is a <strong>scam impersonating us</strong>. Do not share credentials. Report it via
          our <Link href="/contact">Contact page</Link> and to{" "}
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">
            cybercrime.gov.in
          </a>
          .
        </p>
      </LegalSection>

      <LegalSection id="use" title="5. How we use your information">
        <p>We use collected information only for legitimate purposes connected to the service:</p>
        <LegalTable
          headers={["Purpose", "Description"]}
          rows={[
            ["Provide safety checks", "Analyze submitted content with our rule-based engine and return risk guidance"],
            ["Display results & share links", "Show your check outcome and generate a shareable result URL if applicable"],
            ["Rate limiting & abuse prevention", "Enforce fair use (5 anonymous checks per day per IP) and protect infrastructure"],
            ["Aggregate statistics", "Count visitors and completed checks without selling individual profiles"],
            ["Improve detection", "Use anonymized or aggregated patterns to refine rules — not to build advertising profiles"],
            ["Support & communication", "Respond to emails, bug reports, and partnership inquiries"],
            ["Legal compliance", "Respond to valid legal requests or protect users&apos; safety where required by law"],
            ["Future account features", "Authentication, history, family alerts, and notifications — only when you opt in"],
          ]}
        />
        <p>
          We do <strong>not</strong> use your check content for targeted advertising, credit scoring,
          insurance underwriting, or selling lists to third parties.
        </p>
      </LegalSection>

      <LegalSection id="legal-basis" title="6. Legal basis for processing">
        <p>
          Depending on applicable law (including India&apos;s Digital Personal Data Protection Act,
          2023 and related rules, as they apply to us), we rely on one or more of the following:
        </p>
        <ul>
          <li>
            <strong>Consent</strong> — for example when you submit a check, accept cookies, enable
            notifications, or add trusted contacts (future features)
          </li>
          <li>
            <strong>Legitimate interests</strong> — operating a free safety service, preventing
            abuse, securing our systems, and improving scam detection in a privacy-conscious way
          </li>
          <li>
            <strong>Legal obligation</strong> — when we must retain or disclose information under
            applicable law
          </li>
        </ul>
        <p>
          Where consent is required, you may withdraw it at any time for future processing (this
          will not affect processing already performed). Some features may not work if you withdraw
          essential consent.
        </p>
      </LegalSection>

      <LegalSection id="automated" title="7. Automated analysis & profiling">
        <p>
          Our checks use <strong>automated analysis</strong> — primarily deterministic rule-based
          pattern matching tuned for Indian scams, with an optional structured secondary pass when
          scores fall in an ambiguous band. Results are generated without human review of every
          submission.
        </p>
        <ul>
          <li>Automated outputs include risk scores, signal lists, and suggested actions</li>
          <li>These outputs are <strong>guidance only</strong> — not legal, financial, or police decisions</li>
          <li>We do not make solely automated decisions that produce legal or similarly significant effects</li>
          <li>Secondary analysis supplements rules — it is not presented as guaranteed fact</li>
          <li>You may contact us if you believe a result is materially wrong (see feedback on result pages)</li>
        </ul>
      </LegalSection>

      <LegalSection id="retention" title="8. Data retention">
        <LegalTable
          headers={["Data type", "Current retention", "Planned retention"]}
          rows={[
            [
              "Anonymous check content & results",
              "Postgres: result JSON + content hash up to 24 hours, then deleted. In-memory fallback: until server restart.",
              "Registered accounts: up to 90 days check history (user-deletable) when accounts launch",
            ],
            [
              "Rate-limit counters (IP-based)",
              "Daily counters in Redis or server memory; reset per day",
              "Per-account fair use when accounts launch",
            ],
            [
              "Visitor session IDs (stats)",
              "Session ID in browser; server stores ID list for unique counts only",
              "Same approach or anonymized aggregation",
            ],
            ["Cookie consent choice", "Up to 1 year in browser local storage", "Same — see Cookie Policy"],
            ["Feedback (helpful / not helpful)", "Stored with check ID when Postgres enabled", "Same"],
            ["Contact form / email", "As long as needed to resolve inquiry, then deleted or archived per policy", "Same"],
            [
              "Registered account data",
              "Not applicable until accounts launch",
              "Up to 90 days check history (user-deletable); account deleted within 72 hours of request",
            ],
            [
              "Server logs",
              "Short operational retention; IP addresses hashed where logged for rate limits — raw message content not logged",
              "Documented retention schedule at launch",
            ],
          ]}
        />
        <p>
          Expired anonymous checks are purged automatically when Postgres is enabled. We store a
          content hash for checks rather than using message content for advertising profiles.
        </p>
      </LegalSection>

      <LegalSection id="sharing" title="9. Sharing & disclosure">
        <p>
          We <strong>do not sell</strong> your personal data. We do not share check content with
          advertisers or data brokers.
        </p>
        <p>We may share information only in these situations:</p>
        <ul>
          <li>
            <strong>Service providers</strong> — hosting, CDN, email delivery, or security vendors
            under contracts that limit use to providing services to us
          </li>
          <li>
            <strong>Legal requirements</strong> — court orders, lawful requests from authorities, or
            to protect the rights, safety, or property of users and the public
          </li>
          <li>
            <strong>Business transfers</strong> — if Digital Guardian is merged or acquired, data may
            transfer subject to this policy or notice to you
          </li>
          <li>
            <strong>Aggregated research</strong> — anonymized scam trend statistics with no personal
            identifiers (e.g. &quot;UPI collect scams increased this quarter&quot;)
          </li>
          <li>
            <strong>With your direction</strong> — when you share a result link, anyone with the
            link can view that result
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="transfers" title="10. Cross-border transfers">
        <p>
          Digital Guardian is built for users in India. Our primary aim is to process and host data
          in India where feasible.
        </p>
        <p>
          Some infrastructure providers (e.g. global CDNs or cloud regions) may process technical
          data outside India. When that occurs, we use appropriate safeguards such as contractual
          protections and minimization of personal data transferred. We will document major
          subprocessors in an updated annex before large-scale launch.
        </p>
      </LegalSection>

      <LegalSection id="rights" title="11. Your rights & choices">
        <p>Depending on applicable law, you may have the right to:</p>
        <ul>
          <li><strong>Access</strong> — request a copy of personal data we hold about you</li>
          <li><strong>Correction</strong> — ask us to fix inaccurate account information</li>
          <li><strong>Deletion</strong> — request deletion of account data (when accounts exist)</li>
          <li><strong>Withdraw consent</strong> — for optional features such as marketing or analytics</li>
          <li><strong>Grievance redressal</strong> — under Indian law, contact us and escalate if unresolved</li>
          <li><strong>Nominate</strong> — in certain cases under Indian law, nominate another person to exercise rights on your behalf</li>
        </ul>
        <p>
          To exercise rights, email{" "}
          <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a> or use our{" "}
          <Link href="/contact">Contact page</Link>. We may need to verify your identity before
          responding. We aim to respond within timelines required by applicable law.
        </p>
        <LegalCallout variant="info">
          <p>
            Anonymous checks are not linked to an identity unless you contact us about a
            specific result ID. Include the result link or ID in support requests if relevant.
          </p>
        </LegalCallout>
      </LegalSection>

      <LegalSection id="security" title="12. Security measures">
        <p>We apply reasonable technical and organizational measures, including:</p>
        <ul>
          <li>Encryption in transit (HTTPS/TLS) for website and API communication</li>
          <li>Rate limiting and abuse detection on public check endpoints</li>
          <li>Access controls on production systems (least-privilege for team members)</li>
          <li>No storage of OTPs, PINs, or passwords in our forms or logs by design</li>
          <li>Planned encryption at rest when persistent databases are introduced</li>
        </ul>
        <p>
          No online service is completely secure. Do not submit information you would not share
          with a trusted person. If you believe your interaction with us was compromised, contact{" "}
          <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a> promptly.
        </p>
      </LegalSection>

      <LegalSection id="cookies" title="13. Cookies & local storage">
        <p>
          We use essential cookies and browser local storage for consent preferences and session
          statistics. We do not use third-party advertising or analytics cookies.
        </p>
        <p>
          Full details: <Link href="/cookies">Cookie Policy</Link>.
        </p>
      </LegalSection>

      <LegalSection id="third-party" title="14. Third-party websites & services">
        <p>
          Our results may link to official resources (e.g. cybercrime.gov.in, bank helplines). We
          are not responsible for third-party privacy practices. Read their policies before
          submitting data on external sites.
        </p>
        <p>
          App store billing (future paid features) is handled by Google Play or Apple — subject to
          their privacy policies.
        </p>
      </LegalSection>

      <LegalSection id="children" title="15. Children & family use">
        <p>
          Digital Guardian is a family-oriented safety tool, but it is not directed at children
          under 13 to use independently without parental involvement.
        </p>
        <ul>
          <li>Parents and guardians may use the service to help protect children and seniors</li>
          <li>Future family-alert features will require adult account holders and explicit consent</li>
          <li>If you believe a child under 13 submitted personal data without consent, contact us for deletion</li>
        </ul>
      </LegalSection>

      <LegalSection id="sensitive" title="16. Sensitive personal data">
        <p>
          You may paste content that incidentally mentions health, financial hardship, or other
          sensitive topics while describing a scam message. We process this only to provide the
          check you requested.
        </p>
        <p>
          <strong>Do not</strong> deliberately submit Aadhaar numbers, full bank account numbers, or
          medical records unless necessary to describe a scam — and never submit OTPs or PINs.
          Minimize personal identifiers in pasted text when possible.
        </p>
      </LegalSection>

      <LegalSection id="breach" title="17. Data breach notification">
        <p>
          If we become aware of a personal data breach that is likely to affect your rights, we
          will investigate promptly and notify affected users and regulators as required by
          applicable law, including reasonable steps to mitigate harm.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="18. Changes to this policy">
        <p>
          We may update this Privacy Policy when we add features, change data practices, or respond
          to legal requirements. Material changes will be posted on this page with an updated
          &quot;Last updated&quot; date. Continued use after changes constitutes acceptance where
          permitted by law.
        </p>
        <p>
          For significant changes (e.g. new analytics or AI processing), we will provide prominent
          notice on the website and, where required, request fresh consent.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="19. Contact & grievance">
        <p>
          For privacy inquiries, data requests, or general support, email{" "}
          <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a> or use our{" "}
          <Link href="/contact">Contact page</Link>.
        </p>
        <p>
          If you are not satisfied with our response, you may have the right to lodge a complaint
          with the relevant data protection authority in India as applicable law comes into full
          effect.
        </p>
      </LegalSection>

      <LegalFooterNote>
        Last updated 20 August 2026. Related documents:{" "}
        <Link href="/terms">Terms of Service</Link> · <Link href="/disclaimer">Disclaimer</Link> ·{" "}
        <Link href="/cookies">Cookie Policy</Link>
      </LegalFooterNote>
    </LegalPageLayout>
  );
}
