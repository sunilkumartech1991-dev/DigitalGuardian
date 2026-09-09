import type { Metadata } from "next";
import Link from "next/link";
import {
  LegalPageLayout,
  LegalSection,
  LegalCallout,
  LegalFooterNote,
} from "@/components/layout/LegalPageLayout";
import { COMPANY_NAME, COMPANY_PRODUCT_LINE, MOBILE_APPS, OFFICIAL_EMAIL, PORTAL_GOAL, PRODUCT_NAME } from "@/lib/content";
import { TOOLS } from "@/lib/api";

export const metadata: Metadata = {
  title: `About Us — ${PRODUCT_NAME}`,
  description:
    "Digital Fraud Safety India Pvt. Ltd. builds Digital Guardian — India's digital fraud safety app and free web checker for families.",
};

const SECTIONS = [
  { id: "company", title: "Our company" },
  { id: "mission", title: "Our mission" },
  { id: "problem", title: "The problem" },
  { id: "who-we-serve", title: "Who we serve" },
  { id: "how-we-work", title: "How we work" },
  { id: "tools", title: "App & free web tools" },
  { id: "contact", title: "Contact" },
];

export default function AboutPage() {
  return (
    <LegalPageLayout
      title={`About ${PRODUCT_NAME}`}
      description={COMPANY_PRODUCT_LINE}
      sections={SECTIONS}
      currentPath="/about"
    >
      <p className="dg-lead">
        <strong>{PORTAL_GOAL}</strong> {PRODUCT_NAME} helps Indian families answer one urgent
        question: <em>Could this be a scam?</em>
      </p>

      <LegalSection id="company" title="Our company">
        <p>
          <strong>{COMPANY_NAME}</strong> develops and operates <strong>{PRODUCT_NAME}</strong> —
          our digital fraud safety product for India.
        </p>
        <p>
          <strong>{PRODUCT_NAME}</strong> is our mobile app (Android &amp; iOS —{" "}
          {MOBILE_APPS.status.toLowerCase()}, target {MOBILE_APPS.targetLaunch}). Our free web
          tools offer the same safety engine so anyone can check suspicious content before the app
          launches.
        </p>
      </LegalSection>

      <LegalSection id="mission" title="Our mission">
        <p>{PORTAL_GOAL}</p>
        <p>
          {PRODUCT_NAME} exists because suspicious calls, WhatsApp messages, and payment requests
          hit Indian families every day — often under pressure, with no one nearby to ask.
        </p>
        <p>
          We provide a simple answer: check the message, link, or number; get a clear risk
          assessment; know what <strong>not</strong> to do; and involve someone you trust when it
          matters most.
        </p>
      </LegalSection>

      <LegalSection id="problem" title="The problem we solve">
        <p>
          People don&apos;t lack information about scams. They lack{" "}
          <strong>instant guidance at the moment of panic</strong>:
        </p>
        <ul>
          <li>Is this CBI video call real?</li>
          <li>Should I pay this UPI request?</li>
          <li>Is this WhatsApp KYC message genuine?</li>
          <li>Should I share my OTP?</li>
        </ul>
        <LegalCallout variant="info">
          <p>
            {PRODUCT_NAME} answers these questions in seconds — without requiring security expertise
            or a tech-savvy family member on speed dial.
          </p>
        </LegalCallout>
      </LegalSection>

      <LegalSection id="who-we-serve" title="Who we serve">
        <p>
          Our primary users are <strong>families</strong> — adult children protecting parents, and
          seniors who want a simple yes/no before acting on suspicious contact.
        </p>
        <p>
          For common scam types we cover, see{" "}
          <Link href="/#trending">Trending scams in India</Link> on the home page and{" "}
          <Link href="/#tools">all {TOOLS.length} free tools</Link>.
        </p>
      </LegalSection>

      <LegalSection id="how-we-work" title="How we work">
        <p>
          Our safety engine uses <strong>rule-based detection</strong> with a structured secondary
          pass for ambiguous scores. We never present automated output as guaranteed fact. See our{" "}
          <Link href="/disclaimer">Disclaimer</Link> for full limits.
        </p>
        <p>
          See our <Link href="/#faq">FAQ</Link> for accuracy limits, privacy, and what we never ask
          for. Full details are in our <Link href="/privacy">Privacy Policy</Link> and{" "}
          <Link href="/terms">Terms</Link>.
        </p>
      </LegalSection>

      <LegalSection id="tools" title="App & free web tools">
        <p>
          The <strong>{PRODUCT_NAME} mobile app</strong> is {MOBILE_APPS.status.toLowerCase()}{" "}
          (target {MOBILE_APPS.targetLaunch}) with planned features including Scam Mode, family
          alerts, and caller screening.{" "}
          <Link href="/#mobile-apps">See planned app features →</Link>
        </p>
        <p>
          Until then, our free web tools let anyone check suspicious content — messages, links, phone
          numbers, UPI IDs, and more.{" "}
          <Link href="/#tools">Browse all {TOOLS.length} free tools →</Link>
        </p>
      </LegalSection>

      <LegalSection id="contact" title="Contact">
        <p>
          Questions or feedback? Visit our <Link href="/contact">Contact page</Link> or email{" "}
          <a href={`mailto:${OFFICIAL_EMAIL}`}>{OFFICIAL_EMAIL}</a>.
        </p>
        <p className="text-sm text-slate-600 dark:text-slate-400 mt-2">{COMPANY_NAME}</p>
      </LegalSection>

      <LegalFooterNote>
        {COMPANY_NAME} is an independent consumer safety company. {PRODUCT_NAME} is not affiliated
        with any government agency, bank, or law enforcement body.
      </LegalFooterNote>
    </LegalPageLayout>
  );
}
