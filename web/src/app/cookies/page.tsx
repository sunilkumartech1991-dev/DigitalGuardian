import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalPageLayout,
  LegalSection,
  LegalTable,
  LegalCallout,
  LegalFooterNote,
} from "@/components/layout/LegalPageLayout";
import { COMPANY_NAME, OFFICIAL_EMAIL, PRODUCT_NAME, WEBSITE_DOMAIN, WEBSITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Cookie Policy — Digital Guardian",
  description: "How Digital Guardian uses cookies and similar technologies.",
};

const SECTIONS = [
  { id: "what", title: "What are cookies?" },
  { id: "we-use", title: "Cookies we use" },
  { id: "not-use", title: "What we don't use cookies for" },
  { id: "third-party", title: "Third-party cookies" },
  { id: "local-storage", title: "Local storage" },
  { id: "managing", title: "Managing cookies" },
  { id: "updates", title: "Updates" },
  { id: "contact", title: "Contact" },
];

export default function CookiesPage() {
  return (
    <LegalPageLayout
      title="Cookie Policy"
      description="This policy explains how we use cookies and similar technologies on our website."
      sections={SECTIONS}
      currentPath="/cookies"
    >
      <p className="dg-lead">
        This Cookie Policy describes how {COMPANY_NAME} uses cookies and similar technologies when
        you visit <Link href={WEBSITE_URL}><strong>{WEBSITE_DOMAIN}</strong></Link> and related web
        pages for {PRODUCT_NAME}.
      </p>

      <LegalSection id="what" title="1. What are cookies?">
        <p>
          Cookies are small text files stored on your device when you visit a website. They
          help sites remember preferences, keep sessions secure, and understand how visitors
          use the service.
        </p>
      </LegalSection>

      <LegalSection id="we-use" title="2. Cookies we use">
        <LegalTable
          headers={["Category", "Purpose", "Duration"]}
          rows={[
            ["Essential", "Rate limiting, security, cookie consent preference", "Session – 1 year"],
            ["Functional", "Remember language preference (when enabled)", "1 year"],
          ]}
        />
      </LegalSection>

      <LegalSection id="not-use" title="3. What we do not use cookies for">
        <LegalCallout variant="info">
          <p>We never use cookies to:</p>
        </LegalCallout>
        <ul>
          <li>Store message content you submit for checking</li>
          <li>Store OTPs, PINs, or banking credentials</li>
          <li>Run cross-site advertising or sell data to ad networks</li>
        </ul>
      </LegalSection>

      <LegalSection id="third-party" title="4. Third-party cookies">
        <p>
          We do not load third-party analytics or advertising cookies. We may use
          hosting/CDN services for performance and security. If we add analytics in a future
          phase, we will update this policy and request consent before enabling it.
        </p>
        <p>We do not use third-party advertising cookies.</p>
      </LegalSection>

      <LegalSection id="local-storage" title="5. Local storage">
        <p>
          We may use browser local storage (similar to cookies) to store your cookie consent
          choice and UI preferences. This stays on your device and is not shared with third
          parties.
        </p>
      </LegalSection>

      <LegalSection id="managing" title="6. Managing cookies">
        <p>You can control cookies through:</p>
        <ul>
          <li>Our cookie banner (Accept / Essential only) when shown</li>
          <li>Your browser settings — block or delete cookies at any time</li>
        </ul>
        <LegalCallout variant="warning">
          <p>
            Blocking essential cookies may limit some features (e.g. rate-limit tracking for
            anonymous free checks).
          </p>
        </LegalCallout>
      </LegalSection>

      <LegalSection id="updates" title="7. Updates">
        <p>
          We may update this policy when we add new tools or analytics. Check this page for
          the latest version.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="8. Contact">
        <p>
          Cookie or privacy questions:{" "}
          <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a>
        </p>
        <p>
          See also: <Link href="/privacy">Privacy Policy</Link> ·{" "}
          <Link href="/disclaimer">Disclaimer</Link>
        </p>
      </LegalSection>

      <LegalFooterNote>
        Last updated 19 August 2026.
      </LegalFooterNote>
    </LegalPageLayout>
  );
}
