import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalPageLayout,
  LegalSection,
  LegalCallout,
  LegalFooterNote,
} from "@/components/layout/LegalPageLayout";
import { COMPANY_NAME, OFFICIAL_EMAIL, PORTAL_GOAL, PRODUCT_NAME, WEBSITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Disclaimer — Digital Guardian",
  description:
    "Important disclaimers about Digital Guardian scam-checking tools — accuracy limits, no affiliation, and your responsibilities.",
};

const SECTIONS = [
  { id: "overview", title: "Overview" },
  { id: "purpose", title: "Purpose of the service" },
  { id: "no-guarantee", title: "No guarantee" },
  { id: "not-advice", title: "Not professional advice" },
  { id: "no-affiliation", title: "No affiliation" },
  { id: "no-recovery", title: "No fund recovery" },
  { id: "automated", title: "Automated analysis" },
  { id: "your-duty", title: "Your responsibility" },
  { id: "share-links", title: "Share links" },
  { id: "emergency", title: "Emergencies" },
  { id: "impersonation", title: "Impersonation scams" },
  { id: "third-party", title: "Third-party links" },
  { id: "availability", title: "Service availability" },
  { id: "changes", title: "Changes" },
  { id: "contact", title: "Contact" },
];

export default function DisclaimerPage() {
  return (
    <LegalPageLayout
      title="Disclaimer"
      description={`Please read this disclaimer carefully before relying on any check result or guidance from ${PRODUCT_NAME}.`}
      sections={SECTIONS}
      currentPath="/disclaimer"
      lastUpdated="20 August 2026"
    >
      <p className="dg-lead">
        <strong>{PRODUCT_NAME}</strong>, operated by <strong>{COMPANY_NAME}</strong>, provides free
        tools to help you assess whether messages, links, calls, or payments may be scams. Official
        website: <Link href={WEBSITE_URL}>{WEBSITE_URL}</Link>. {PORTAL_GOAL} This Disclaimer explains important limits on what we provide and what you
        should — and should not — expect from us.
      </p>

      <LegalCallout variant="warning">
        <p>
          <strong>Short version:</strong> We offer guidance, not guarantees. We are not a bank,
          police agency, or government body. We cannot confirm anything is 100% safe, recover lost
          money, or replace official verification. When in doubt, do not pay and do not share OTPs.
        </p>
      </LegalCallout>

      <LegalSection id="overview" title="1. Overview">
        <p>
          By using Digital Guardian (website, apps, and related services), you acknowledge that you
          have read and understood this Disclaimer together with our{" "}
          <Link href="/terms">Terms of Service</Link> and{" "}
          <Link href="/privacy">Privacy Policy</Link>.
        </p>
        <p>
          If you do not agree, please do not use the service. This Disclaimer applies to all users
          in India and elsewhere who access our tools.
        </p>
      </LegalSection>

      <LegalSection id="purpose" title="2. Purpose of the service">
        <p>
          Digital Guardian is an <strong>informational and educational</strong> safety platform.
          We analyze content you submit against known scam patterns common in India and return:
        </p>
        <ul>
          <li>A risk score and risk level</li>
          <li>Detected signals explaining what matched</li>
          <li>Practical &quot;do not&quot; guidance and suggested next steps</li>
          <li>References to official reporting channels where relevant</li>
        </ul>
        <p>
          Our tools are designed to help you pause, think, and verify — especially under pressure
          from scammers who create urgency.
        </p>
      </LegalSection>

      <LegalSection id="no-guarantee" title="3. No guarantee of accuracy or safety">
        <p>
          All check results are <strong>estimates</strong> produced by automated analysis. We do{" "}
          <strong>not</strong> warrant or guarantee that:
        </p>
        <ul>
          <li>Any message, link, phone number, person, or payment is safe or unsafe</li>
          <li>Every scam will be detected, including new or customized fraud</li>
          <li>Legitimate communications will never be flagged (false positives can occur)</li>
          <li>Following our guidance will prevent financial loss or other harm</li>
        </ul>
        <LegalCallout variant="warning">
          <p>
            We <strong>never</strong> tell you something is &quot;100% safe.&quot; When our rules
            find no strong patterns, we still say we <em>cannot confirm it is safe</em>. A low risk
            score means we did not match known scam signals — not a certificate of trust.
          </p>
        </LegalCallout>
      </LegalSection>

      <LegalSection id="not-advice" title="4. Not legal, financial, or law-enforcement advice">
        <p>Digital Guardian is not a substitute for:</p>
        <ul>
          <li>Legal advice from a qualified advocate or lawyer</li>
          <li>Investment, tax, or financial advice from a registered professional</li>
          <li>Official verification from your bank, payment app, or government department</li>
          <li>Police investigation, cybercrime prosecution, or court proceedings</li>
          <li>Medical, psychological, or emergency intervention</li>
        </ul>
        <p>
          Always contact official channels directly — using phone numbers on your bank card, official
          apps, or government websites you type yourself — before transferring money or sharing
          sensitive codes.
        </p>
      </LegalSection>

      <LegalSection id="no-affiliation" title="5. No government, bank, or brand affiliation">
        <p>
          {COMPANY_NAME} is an <strong>independent</strong> consumer safety company.{" "}
          <strong>{PRODUCT_NAME}</strong> is <strong>not</strong> affiliated with, endorsed by, or
          operated on behalf of:
        </p>
        <ul>
          <li>Any ministry, regulator, or law-enforcement agency of India (including CBI, ED, RBI, TRAI, police, or income tax authorities)</li>
          <li>Any bank, NBFC, wallet, or UPI operator</li>
          <li>WhatsApp, Meta, Google, Apple, Amazon, Flipkart, or other companies except as ordinary users of public web standards</li>
          <li>Any lottery, KBC, courier, or utility brand referenced in educational examples</li>
        </ul>
        <p>
          Mentions of real organization names in tool examples describe common impersonation tactics
          — not partnerships or official status.
        </p>
      </LegalSection>

      <LegalSection id="no-recovery" title="6. We cannot recover lost money">
        <p>
          Digital Guardian <strong>cannot</strong>:
        </p>
        <ul>
          <li>Reverse UPI, bank, or card transactions</li>
          <li>Freeze scammer accounts or wallets</li>
          <li>Arrest or prosecute anyone</li>
          <li>Guarantee refund from your bank or payment provider</li>
          <li>Act as a mediator in disputes between you and third parties</li>
        </ul>
        <p>
          If you have already lost money, contact your bank&apos;s fraud helpline immediately and
          report at{" "}
          <Link href="/contact">Contact</Link> (for helpline links) or{" "}
          <a href="https://cybercrime.gov.in/" target="_blank" rel="noopener noreferrer">
            cybercrime.gov.in
          </a>
          . Speed matters.
        </p>
      </LegalSection>

      <LegalSection id="automated" title="7. Automated, rule-based analysis">
        <p>
          Checks use <strong>automated analysis</strong> — primarily rule-based pattern matching
          tuned for scams reported in India, with a structured secondary pass for ambiguous scores.
          Results are generated without human review of every submission.
        </p>
        <ul>
          <li>We do not perform live database lookups of every phone number or UPI ID</li>
          <li>We do not guarantee detection of voice cloning, deepfake video, or novel fraud</li>
          <li>Secondary analysis supplements rules — it is guidance, not guaranteed fact</li>
          <li>Tool descriptions on each page explain specific limits for that check type</li>
          <li>We improve rules over time but cannot eliminate all errors</li>
        </ul>
      </LegalSection>

      <LegalSection id="your-duty" title="8. Your responsibility">
        <p>You are solely responsible for decisions you make after using our tools, including:</p>
        <ul>
          <li>Whether to pay, share OTPs, install apps, or grant remote access</li>
          <li>Whether to trust a caller, message sender, or website</li>
          <li>What personal information you paste into check forms</li>
          <li>Who you share result links with</li>
        </ul>
        <p>
          Do not submit OTPs, UPI PINs, or banking passwords — our forms never require them. If
          anyone claiming to be Digital Guardian asks for credentials, that is a scam.
        </p>
      </LegalSection>

      <LegalSection id="share-links" title="9. Share links & result visibility">
        <p>
          Check results may include a unique URL. Anyone with that link can view the result while it
          remains available on our systems. Do not share links publicly if they contain sensitive
          personal details.
        </p>
      </LegalSection>

      <LegalSection id="emergency" title="10. Not an emergency service">
        <p>
          Digital Guardian is not an emergency hotline. If you or someone else is in immediate
          physical danger, contact local emergency services. For active fraud in progress, call your
          bank and the Cyber Helpline <a href="tel:1930">1930</a> without delay.
        </p>
      </LegalSection>

      <LegalSection id="impersonation" title="11. Scammers impersonating Digital Guardian">
        <p>
          Fraudsters may pretend to be Digital Guardian, our staff, or a &quot;verification
          partner&quot; and ask for payment, OTP, or remote access. We will never:
        </p>
        <ul>
          <li>Call you demanding payment to &quot;clear&quot; a scam flag</li>
          <li>Ask for OTP, UPI PIN, or passwords to complete a check</li>
          <li>Charge money on the website to unlock or verify results</li>
          <li>Request installation of AnyDesk, TeamViewer, or similar tools for a web check</li>
        </ul>
        <p>
          Report impersonation via our <Link href="/contact">Contact page</Link>.
        </p>
      </LegalSection>

      <LegalSection id="third-party" title="12. Third-party websites & content">
        <p>
          We may link to external sites (government portals, banks, reporting tools). We do not
          control third-party content, availability, or security. Visiting external links is at your
          own risk — verify URLs carefully.
        </p>
      </LegalSection>

      <LegalSection id="availability" title="13. Service availability & changes">
        <p>
          We strive to keep Digital Guardian available and accurate, but we do not guarantee
          uninterrupted access. The service may change, tools may be added or removed, and results
          may be temporarily unavailable during maintenance or technical issues.
        </p>
        <p>
          Free anonymous checks are subject to fair-use limits (currently 5 checks per day per IP
          address). Limits may change with notice on the website.
        </p>
      </LegalSection>

      <LegalSection id="changes" title="14. Updates to this disclaimer">
        <p>
          We may update this Disclaimer when our service evolves or laws change. The &quot;Last
          updated&quot; date reflects the current version. Continued use after updates constitutes
          acceptance where permitted by law.
        </p>
      </LegalSection>

      <LegalSection id="contact" title="15. Contact">
        <p>
          Questions about this Disclaimer:{" "}
          <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a>
        </p>
        <p>
          General support: <Link href="/contact">Contact us</Link>
        </p>
      </LegalSection>

      <LegalFooterNote>
        Last updated 20 August 2026. See also:{" "}
        <Link href="/terms">Terms of Service</Link> · <Link href="/privacy">Privacy Policy</Link>
      </LegalFooterNote>
    </LegalPageLayout>
  );
}
