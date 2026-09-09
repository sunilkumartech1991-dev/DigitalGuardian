import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalPageLayout,
  LegalSection,
  LegalTable,
  LegalCallout,
  LegalFooterNote,
} from "@/components/layout/LegalPageLayout";
import { COMPANY_NAME, OFFICIAL_EMAIL, PORTAL_GOAL, PRODUCT_NAME, WEBSITE_URL } from "@/lib/content";

export const metadata: Metadata = {
  title: "Terms of Service — Digital Guardian",
  description:
    "Complete terms and conditions for using Digital Guardian free safety tools, website, and future mobile apps.",
};

const SECTIONS = [
  { id: "acceptance", title: "Acceptance" },
  { id: "eligibility", title: "Eligibility" },
  { id: "service", title: "Service description" },
  { id: "limitations", title: "Service limitations" },
  { id: "accuracy", title: "No guarantee" },
  { id: "advice", title: "Not professional advice" },
  { id: "affiliation", title: "No affiliation" },
  { id: "responsibilities", title: "Your responsibilities" },
  { id: "prohibited", title: "Prohibited uses" },
  { id: "content", title: "Content you submit" },
  { id: "share-links", title: "Share links & results" },
  { id: "fair-use", title: "Fair use & rate limits" },
  { id: "accounts", title: "Accounts (future)" },
  { id: "billing", title: "Free tier & billing" },
  { id: "ip", title: "Intellectual property" },
  { id: "third-party", title: "Third-party links" },
  { id: "liability", title: "Limitation of liability" },
  { id: "indemnification", title: "Indemnification" },
  { id: "termination", title: "Termination" },
  { id: "disputes", title: "Disputes & governing law" },
  { id: "general", title: "General provisions" },
  { id: "contact", title: "Contact" },
];

export default function TermsPage() {
  return (
    <LegalPageLayout
      title="Terms of Service"
      description={`Please read these terms carefully. They govern your use of ${PRODUCT_NAME} and explain what we do — and do not — provide.`}
      sections={SECTIONS}
      currentPath="/terms"
      lastUpdated="20 August 2026"
    >
      <p className="dg-lead">
        These Terms of Service (&quot;Terms&quot;) are a legal agreement between you and{" "}
        <strong>{COMPANY_NAME}</strong> for use of <strong>{PRODUCT_NAME}</strong> (our digital
        fraud safety app and free web checker at <Link href={WEBSITE_URL}>{WEBSITE_URL}</Link>). {PORTAL_GOAL}{" "}
        By accessing or using our website,
        APIs, or apps, you agree to these Terms. If you do not agree, do not use the service.
      </p>

      <LegalCallout variant="info">
        <p>
          <strong>Plain-language summary:</strong> {PRODUCT_NAME} provides free scam-checking
          tools for guidance only. We are not a bank, police force, or government agency. We cannot
          guarantee every scam will be detected or that every warning is correct. Always verify
          through official channels before paying money or sharing OTPs. See our{" "}
          <Link href="/disclaimer">Disclaimer</Link> for full details.
        </p>
      </LegalCallout>

      <LegalSection id="acceptance" title="1. Acceptance of terms">
        <p>
          These Terms apply to all visitors, users, and others who access the service (&quot;you&quot;,
          &quot;your&quot;). They incorporate by reference our{" "}
          <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/cookies">Cookie Policy</Link>.
        </p>
        <p>
          We may update these Terms from time to time. The &quot;Last updated&quot; date at the top
          of this page indicates the current version. Material changes will be posted here.
          Continued use after changes constitutes acceptance where permitted by law.
        </p>
      </LegalSection>

      <LegalSection id="eligibility" title="2. Eligibility">
        <p>You may use Digital Guardian if:</p>
        <ul>
          <li>You are at least 13 years of age (or the age of digital consent in your jurisdiction)</li>
          <li>You have the legal capacity to enter into this agreement</li>
          <li>You are not barred from using the service under applicable law</li>
          <li>You use the service for personal or household safety purposes (unless we agree in writing to B2B use)</li>
        </ul>
        <p>
          If you use the service on behalf of a family member (e.g. helping a parent check a
          message), you confirm you have their permission to submit content describing their
          situation where applicable.
        </p>
      </LegalSection>

      <LegalSection id="service" title="3. Service description">
        <p>
          Digital Guardian provides <strong>scam risk assessment tools</strong> for informational
          and educational purposes. Depending on the tool you choose, you may submit:
        </p>
        <ul>
          <li>Text messages, emails, or chat transcripts</li>
          <li>URLs, QR-related links, or app download links</li>
          <li>Phone numbers or caller scripts</li>
          <li>UPI IDs, payment requests, or transaction context</li>
          <li>Other content relevant to India-specific fraud patterns</li>
        </ul>
        <p>We analyze submitted content and return outputs such as:</p>
        <ul>
          <li>A numeric risk score and risk level (e.g. low, suspicious, high, critical)</li>
          <li>Detected signals explaining why patterns matched</li>
          <li>&quot;Do NOT&quot; guidance and recommended next steps</li>
          <li>Reporting references where appropriate</li>
        </ul>
        <p>
          Digital Guardian provides free web tools and rule-based analysis to help you assess scam
          risk before you act.
        </p>
      </LegalSection>

      <LegalSection id="limitations" title="4. Current service limitations">
        <p>When using Digital Guardian today, you acknowledge that:</p>
        <LegalTable
          headers={["Area", "Current behavior"]}
          rows={[
            [
              "Analysis engine",
              "Rule-based patterns for Indian scams, plus a structured secondary pass for ambiguous scores (30–70 band). Outputs are guidance only — never guaranteed facts.",
            ],
            ["Accounts", "No user registration on the website yet"],
            [
              "Check storage",
              "With Postgres: results stored by ID with content hash (not full duplicate logging in analytics); anonymous results expire after 24 hours. Without Postgres: in-memory until server restart.",
            ],
            ["Rate limits", "5 free checks per day per IP address for anonymous users (Redis or in-memory counters)"],
            ["Feedback", "Thumbs up/down saved to database when Postgres is configured; otherwise held in memory until restart"],
            ["Visitor stats", "Aggregate counts only — no personal browsing profiles"],
            ["Mobile apps", "Not yet publicly available — features described are planned"],
          ]}
        />
        <p>
          We may improve or change service behavior as we test and grow. We will update these Terms
          and the Privacy Policy when we introduce accounts, persistent storage, or other material
          changes.
        </p>
      </LegalSection>

      <LegalSection id="accuracy" title="5. No guarantee of accuracy or safety">
        <p>
          Results are <strong>estimates</strong> based on automated analysis. We do{" "}
          <strong>not</strong> guarantee:
        </p>
        <ul>
          <li>That any message, link, person, or payment is safe or unsafe with 100% certainty</li>
          <li>Detection of all scams, including new or highly customized fraud</li>
          <li>Absence of false positives (legitimate messages flagged as risky)</li>
          <li>Prevention of financial loss, identity theft, or emotional harm</li>
          <li>That following our guidance will produce any particular outcome</li>
        </ul>
        <LegalCallout variant="warning">
          <p>
            When our rules find no strong scam patterns, we still do <strong>not</strong> claim
            something is safe. We indicate that we <em>cannot confirm it is safe</em>. Low risk
            means we did not match known patterns — not a certificate of trustworthiness.
          </p>
        </LegalCallout>
        <p>
          Scammers evolve quickly. A clean result today does not guarantee safety tomorrow if new
          tactics emerge. Always use official apps, known phone numbers, and in-person verification
          for high-stakes decisions.
        </p>
      </LegalSection>

      <LegalSection id="advice" title="6. Not legal, financial, or emergency advice">
        <p>Digital Guardian is not a substitute for:</p>
        <ul>
          <li>Legal advice from a qualified lawyer</li>
          <li>Financial advice from a registered advisor or your bank</li>
          <li>Law-enforcement investigation or emergency response</li>
          <li>Medical or mental-health crisis intervention</li>
        </ul>
        <p>
          If you are in immediate danger, contact local emergency services. If you have lost money,
          contact your bank&apos;s fraud helpline and report at{" "}
          <Link href="/contact">Contact</Link> (for helpline links) or cybercrime.gov.in.
        </p>
        <p>
          We cannot recover stolen funds, freeze scammer accounts, or arrest individuals.
        </p>
      </LegalSection>

      <LegalSection id="affiliation" title="7. No government, bank, or brand affiliation">
        <LegalCallout variant="neutral">
          <p>
            {COMPANY_NAME} is an <strong>independent</strong> consumer safety company.{" "}
            <strong>{PRODUCT_NAME}</strong> is not affiliated with, endorsed by, or operated on behalf of:
          </p>
        </LegalCallout>
        <ul>
          <li>Any government of India ministry, agency, or police force (CBI, ED, RBI, TRAI, etc.)</li>
          <li>Any bank, NBFC, payment app, or UPI network operator</li>
          <li>WhatsApp, Meta, Google, Apple, or other platforms except as ordinary users of open web standards</li>
          <li>Any courier, e-commerce, or lottery brand mentioned in educational examples</li>
        </ul>
        <p>
          References to real organizations in tool examples describe common impersonation scams —
          not partnerships.
        </p>
      </LegalSection>

      <LegalSection id="responsibilities" title="8. Your responsibilities">
        <p>When using Digital Guardian, you agree to:</p>
        <ul>
          <li>Use the service only for lawful, personal safety purposes</li>
          <li>Make your own decisions — our output is guidance, not a command</li>
          <li>Verify important claims through official channels before paying or sharing OTPs</li>
          <li>Not rely solely on our results for large financial transactions</li>
          <li>Keep your devices and accounts secure independently of our service</li>
          <li>Report impersonation of Digital Guardian if someone abuses our name</li>
        </ul>
      </LegalSection>

      <LegalSection id="prohibited" title="9. Prohibited uses">
        <p>You must not:</p>
        <ul>
          <li>Submit content you do not have permission to share (e.g. others&apos; private messages without consent)</li>
          <li>Abuse rate limits, scrape, crawl, or automate bulk checks without written permission</li>
          <li>Attempt to reverse-engineer, decompile, or extract our rule sets or models</li>
          <li>Probe, scan, or test vulnerabilities except through an authorized bug-bounty program</li>
          <li>Upload malware, illegal content, or content designed to crash our systems</li>
          <li>Impersonate Digital Guardian staff or misrepresent our results as official bank/government verdicts</li>
          <li>Resell, white-label, or commercially exploit the service without a license</li>
          <li>Use the service to harass, defame, or falsely accuse individuals without basis</li>
        </ul>
        <p>
          Violations may result in IP blocking, termination of access, and referral to authorities
          where appropriate.
        </p>
      </LegalSection>

      <LegalSection id="content" title="10. Content you submit">
        <p>
          You retain ownership of content you paste into check tools. You grant us a limited
          license to process that content solely to provide the check, improve security, enforce
          rate limits, and (in anonymized form) improve scam detection rules.
        </p>
        <p>You represent that:</p>
        <ul>
          <li>You have the right to submit the content for analysis</li>
          <li>Your submission does not violate third-party rights or applicable law</li>
          <li>You will not submit OTPs, PINs, or passwords even though our forms do not request them</li>
        </ul>
        <p>
          See our <Link href="/privacy">Privacy Policy</Link> for retention and deletion practices.
        </p>
      </LegalSection>

      <LegalSection id="share-links" title="11. Share links & public results">
        <p>
          After a check, you may receive a unique result URL (share link). Anyone with that link
          may view the result while it remains available on our servers.
        </p>
        <ul>
          <li>Do not share result links publicly if they contain sensitive personal information</li>
          <li>We are not responsible for how others use information you choose to share</li>
          <li>Results expire per our retention schedule (24 hours for anonymous checks when Postgres is enabled; see Privacy Policy)</li>
        </ul>
      </LegalSection>

      <LegalSection id="fair-use" title="12. Fair use & rate limits">
        <p>
          Free tools are offered subject to fair-use limits to keep the service available for
          everyone. Anonymous users are currently limited to <strong>5 checks per day per IP
          address</strong>.
        </p>
        <p>
          We may adjust limits, introduce queues, or require accounts to prevent abuse. Attempts
          to circumvent limits (VPN rotation, distributed bots, etc.) violate these Terms.
        </p>
        <p>
          Future authenticated tiers may offer higher limits. Details will be published before
          launch.
        </p>
      </LegalSection>

      <LegalSection id="accounts" title="13. User accounts (future)">
        <p>
          When mobile apps and accounts launch, additional terms may apply, including:
        </p>
        <ul>
          <li>Accurate registration information and safeguarding login credentials</li>
          <li>Responsibility for activity under your account</li>
          <li>Deletion requests via in-app settings or support</li>
          <li>Family and trusted-contact features requiring explicit consent from all parties</li>
        </ul>
        <p>
          Account terms will be presented at sign-up and updated here before launch.
        </p>
      </LegalSection>

      <LegalSection id="billing" title="14. Free tier, subscriptions & refunds">
        <p>
          Core web safety checking is <strong>free</strong>. Optional paid
          features (e.g. advanced caller screening, family plans) may be offered via mobile app
          stores.
        </p>
        <ul>
          <li>Paid subscriptions will be billed by Google Play or Apple App Store</li>
          <li>Refunds follow the respective store&apos;s policies</li>
          <li>Prices, features, and availability will be shown clearly before purchase</li>
          <li>We do not charge users on the website to &quot;unlock&quot; or &quot;verify&quot; results</li>
        </ul>
      </LegalSection>

      <LegalSection id="ip" title="15. Intellectual property">
        <p>
          Digital Guardian name, logo, website design, safety engine, rule sets, documentation, and
          original content are owned by us or our licensors and protected by applicable intellectual
          property laws.
        </p>
        <p>You may:</p>
        <ul>
          <li>Use the free tools for personal, non-commercial safety checks</li>
          <li>Share result links using built-in sharing features</li>
          <li>Quote brief excerpts with attribution for news or education</li>
        </ul>
        <p>You may not:</p>
        <ul>
          <li>Copy, modify, or redistribute our engine, rules, or bulk content commercially</li>
          <li>Use our trademarks to imply endorsement without permission</li>
          <li>Remove copyright or proprietary notices</li>
        </ul>
      </LegalSection>

      <LegalSection id="third-party" title="16. Third-party links & services">
        <p>
          Our site may link to external resources (government portals, banks, app stores). We do
          not control and are not responsible for third-party content, availability, or policies.
          Your use of third-party services is at your own risk.
        </p>
      </LegalSection>

      <LegalSection id="liability" title="17. Limitation of liability">
        <p>
          To the maximum extent permitted by applicable law in India:
        </p>
        <ul>
          <li>
            The service is provided <strong>&quot;as is&quot;</strong> and{" "}
            <strong>&quot;as available&quot;</strong> without warranties of any kind, whether express
            or implied, including merchantability, fitness for a particular purpose, or
            non-infringement
          </li>
          <li>
            We are not liable for indirect, incidental, special, consequential, or punitive damages,
            including lost profits, lost data, emotional distress, or financial loss arising from
            reliance on check results
          </li>
          <li>
            Our total liability for any claim relating to the service shall not exceed the greater
            of (a) the amount you paid us in the 12 months before the claim, or (b) ₹1,000, except
            where law prohibits such limitation
          </li>
        </ul>
        <p>
          Some jurisdictions do not allow certain exclusions — in those cases, our liability is
          limited to the fullest extent permitted by law.
        </p>
      </LegalSection>

      <LegalSection id="indemnification" title="18. Indemnification">
        <p>
          You agree to defend, indemnify, and hold harmless {COMPANY_NAME}, its directors, officers,
          employees, and agents from claims, damages, losses, and expenses (including reasonable legal
          fees) arising from:
        </p>
        <ul>
          <li>Your misuse of the service or violation of these Terms</li>
          <li>Content you submit that infringes third-party rights</li>
          <li>Your misrepresentation of our results as official government or bank findings</li>
        </ul>
      </LegalSection>

      <LegalSection id="termination" title="19. Suspension & termination">
        <p>
          We may suspend or terminate access immediately if we reasonably believe you violated these
          Terms, abused the service, or posed a security risk.
        </p>
        <p>
          You may stop using the service at any time. When accounts exist, you may request
          deletion per the Privacy Policy.
        </p>
        <p>
          Sections that by nature should survive (limitations of liability, indemnification,
          governing law) will survive termination.
        </p>
      </LegalSection>

      <LegalSection id="disputes" title="20. Disputes & governing law">
        <p>
          These Terms are governed by the laws of <strong>India</strong>, without regard to
          conflict-of-law principles.
        </p>
        <p>
          Subject to mandatory consumer protection laws, courts in India shall have jurisdiction
          over disputes. We encourage you to contact us first at{" "}
          <Link href="/contact">Contact</Link> to resolve concerns informally.
        </p>
        <p>
          Nothing in these Terms limits rights you may have under applicable consumer protection
          legislation that cannot be waived by contract.
        </p>
      </LegalSection>

      <LegalSection id="general" title="21. General provisions">
        <ul>
          <li>
            <strong>Entire agreement:</strong> These Terms, Privacy Policy, and Cookie Policy
            constitute the entire agreement regarding the service
          </li>
          <li>
            <strong>Severability:</strong> If any provision is unenforceable, the remainder stays in
            effect
          </li>
          <li>
            <strong>No waiver:</strong> Failure to enforce a provision is not a waiver of future
            enforcement
          </li>
          <li>
            <strong>Assignment:</strong> We may assign these Terms in a merger or acquisition; you
            may not assign without our consent
          </li>
          <li>
            <strong>Force majeure:</strong> We are not liable for delays or failures due to events
            beyond reasonable control (natural disasters, outages, war, government action, etc.)
          </li>
          <li>
            <strong>Language:</strong> English is the controlling language of these Terms
          </li>
        </ul>
      </LegalSection>

      <LegalSection id="contact" title="22. Contact">
        <p>
          Questions about these Terms:{" "}
          <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a>
        </p>
        <p>
          General support: <Link href="/contact">Contact us</Link>
        </p>
      </LegalSection>

      <LegalFooterNote>
        Last updated 20 August 2026. See also:{" "}
        <Link href="/privacy">Privacy Policy</Link> · <Link href="/disclaimer">Disclaimer</Link> ·{" "}
        <Link href="/cookies">Cookie Policy</Link>
      </LegalFooterNote>
    </LegalPageLayout>
  );
}
