/** Shared site content — single source for copy consistency */

export const COMPANY_NAME = "Digital Fraud Safety India Pvt. Ltd.";
export const COMPANY_BYLINE = `A product of ${COMPANY_NAME}`;
export const PRODUCT_NAME = "Digital Guardian";
export const WEBSITE_URL = "https://www.digitalfraudsafe.in";
export const WEBSITE_DOMAIN = "www.digitalfraudsafe.in";
/** Official email for all communication (support, privacy, legal, partnerships) */
export const OFFICIAL_EMAIL = "support@digitalfraudsafe.in";
export const SUPPORT_EMAIL = OFFICIAL_EMAIL;
export const COMPANY_PRODUCT_LINE = `${COMPANY_NAME} develops and operates ${PRODUCT_NAME} — India's digital fraud safety app and free web checker.`;

export const PORTAL_GOAL =
  "Our top goal is to protect everyone from digital and other scams — and help everyone stay digitally safe.";

export const MOBILE_APPS = {
  status: "Coming soon",
  targetLaunch: "Q1 2027",
  platforms: [
    {
      id: "android",
      name: "Android",
      store: "Google Play",
      icon: "▶",
      note: "Android 8.0+",
    },
    {
      id: "ios",
      name: "iOS",
      store: "App Store",
      icon: "",
      note: "iOS 15+",
    },
  ],
  headline: "Digital Guardian app — always-on protection",
  subhead:
    "Digital Guardian is our mobile app for Android & iOS. Free web tools on this site use the same safety engine today; the app adds Scam Mode, family alerts, and caller protection.",
  features: [
    {
      icon: "🚨",
      title: "Scam Mode",
      desc: "One-tap panic button — quick check while on a suspicious call or video chat (planned).",
    },
    {
      icon: "👨‍👩‍👧",
      title: "Family alerts",
      desc: "Notify a trusted contact when a parent or senior gets a high-risk check result.",
    },
    {
      icon: "📞",
      title: "Caller screening",
      desc: "See risk hints for unknown numbers before you answer (planned PROTECT feature).",
    },
    {
      icon: "🔔",
      title: "Push alerts",
      desc: "New scam patterns and safety tips tailored for India — opt in anytime.",
    },
    {
      icon: "📋",
      title: "Check history",
      desc: "Review past checks (90-day retention, deletable in settings).",
    },
    {
      icon: "🌐",
      title: "Works with web tools",
      desc: "Same safety engine as the free website — one account, all devices.",
    },
  ],
  notifyCta: "Want early access?",
  notifyEmail: SUPPORT_EMAIL,
} as const;

export const FAQ_SECTIONS = [
  {
    title: "Getting started",
    items: [
      {
        q: "Is Digital Guardian really free?",
        a: "Yes — every safety tool on this website is free to use with no payment, signup, or credit card required. Anonymous visitors can run up to 5 checks per day (per device/IP) so the service stays available for everyone. You get the full result: risk score, detected signals, do-not-do list, and shareable link. Optional paid PROTECT features (caller screening, family alerts) may come with mobile apps later — core scam checking will remain free.",
      },
      {
        q: "How many safety tools are available?",
        a: "We offer 47 dedicated check tools, grouped into five categories on the home page: Messages & notices, Identity & access, Links & QR, Payments & bills, and Money & jobs. Each tool is tuned for a specific scam pattern common in India — from WhatsApp KYC and digital arrest to UPI collect requests and Telegram earning schemes. Scroll to Free tools on the home page or use search to find the right one.",
      },
      {
        q: "Which tool should I use?",
        a: "Match the tool to what you received: WhatsApp forward → WhatsApp Check; suspicious link → Check Link; unknown phone number → Phone Number; payment or UPI ID → Before Paying; CBI/ED/police threat → Government Notice or Digital arrest check; job or task offer → Job Offer or Part-Time Task. When unsure, Check Message works as a general starting point — it runs the same safety engine with broad rules. Category-specific tools add extra signals and advice relevant to that scam type.",
      },
      {
        q: "Do I need to create an account?",
        a: "No account is needed for web checks today. Open any tool, paste the message/link/number, and tap Check — results appear in seconds. We do not ask for your phone number, email, or Aadhaar to run a check. A free account (planned with mobile apps) will add check history, higher daily limits, and family alerts — but the core experience will stay account-free.",
      },
      {
        q: "Is Digital Guardian affiliated with the government or my bank?",
        a: `No. ${PRODUCT_NAME} is a product of ${COMPANY_NAME} — an independent consumer safety company. We are not CBI, ED, RBI, TRAI, Income Tax, police, or any bank or wallet provider. Scammers often impersonate these names; our Government Notice tool exists to help you spot fake threats, not to act on behalf of agencies. Always verify through official channels you find yourself (bank number on your card, government .gov.in sites, official app stores).`,
      },
    ],
  },
  {
    title: "Safety, accuracy & trust",
    items: [
      {
        q: "Can you guarantee something is safe?",
        a: "Never. We will not tell you something is 100% safe or legit — even when our score is low. Scammers constantly invent new scripts, clone voices, and use fresh phone numbers that rules may not have seen yet. A low score only means we did not find strong scam patterns in what you pasted. Always confirm payee names in your UPI app, call banks on the number printed on your card, and visit official websites directly — not via links in messages.",
      },
      {
        q: "How do checks work technically?",
        a: "Checks run through a safety engine built for Indian scams. First, deterministic rules match patterns — urgency language, fake government phrases, suspicious URLs, risky country codes (+92, +234), UPI red flags, and known scam scripts in English and Hindi/Hinglish. For ambiguous scores (roughly the middle band), a second structured analysis pass adds extra signals without treating guesses as facts. Results include every matched signal so you can see exactly why we flagged something — no black box.",
      },
      {
        q: "What if the result is wrong?",
        a: "Use the thumbs up/down feedback on your result page — it helps us tune rules for real-world scams. False negatives (a scam marked low) can happen with novel or highly customized fraud; false positives (legitimate message marked high) can happen with urgent but genuine bank alerts. When in doubt, pause before paying or sharing OTP regardless of our score. If you lost money, report to cybercrime.gov.in and your bank — our tool helps prevent loss, not recover funds.",
      },
      {
        q: "Can a scam slip through undetected?",
        a: "Yes. Well-crafted, personalised, or brand-new scams may not match our rules yet — especially voice clones, deepfake video, or messages with no obvious keywords. We are designed to fail conservatively: warn when patterns match, stay cautious when unsure, and never falsely reassure you with a 'safe' label. Treat Digital Guardian as one layer of defence alongside your own verification, caller ID apps, and bank security settings.",
      },
      {
        q: "Why do you show detected signals?",
        a: "Transparency builds trust. Instead of a mystery score, you see each pattern we matched — e.g. 'Urgency language', 'Suspicious URL', 'International prefix +92', 'Government impersonation'. Signals explain why the score went up and help you learn what to watch for next time. If you disagree with a signal, use feedback — we map every signal to a specific rule we can improve.",
      },
    ],
  },
  {
    title: "Privacy & data",
    items: [
      {
        q: "Do you ask for OTP, UPI PIN, or passwords?",
        a: "Never — not on the website, not in email, not on WhatsApp, and not on any call claiming to be us. We only analyze text, URLs, or numbers you paste into a check form. If anyone asking for OTP, UPI PIN, CVV, Aadhaar OTP, or remote-access install says they are from Digital Guardian, that is itself a scam. Real checks need only the suspicious content — never your credentials.",
      },
      {
        q: "What happens to content I submit?",
        a: "Your input is sent to our safety engine, analyzed, and used to generate your result (score, signals, advice). We do not sell message content, use it for advertising, or share it with third parties for marketing. Anonymous checks are not linked to your name or phone number. Retention periods and technical details are in our Privacy Policy — we aim to keep storage minimal and India-first where possible.",
      },
      {
        q: "Can someone see what I checked?",
        a: "Anonymous web checks are not tied to your identity in our system. Each result gets a unique link — only people you share that link with can view it. Do not submit someone else's private messages, photos, or financial details without their permission. Avoid pasting your own Aadhaar, PAN, or full bank account numbers unless necessary for the check context.",
      },
      {
        q: "Is checking a sextortion message safe?",
        a: "Yes — paste only the text of the threat (not intimate images). We analyze it securely and minimize what we store. Do not pay the blackmailer; payment rarely stops extortion and marks you as a repeat target. Block the account, preserve screenshots, and report to cybercrime.gov.in (1930 helpline). If minors are involved, contact local police immediately — do not handle it alone.",
      },
    ],
  },
  {
    title: "Scam types we cover",
    items: [
      {
        q: "Can you check digital arrest / CBI / ED calls?",
        a: "Yes — use Government Notice or the Digital arrest check tool. Real CBI, ED, police, and courts do not 'digitally arrest' people over WhatsApp or video call, demand UPI payment for 'settlement', or ask you to stay on camera while transferring money. These are always scams. End the call, tell someone you trust, and run the script through our checker. Never install AnyDesk, TeamViewer, or similar remote-access apps at a caller's request.",
      },
      {
        q: "Can you check WhatsApp KYC or lottery messages?",
        a: "Yes — WhatsApp Check and Lottery & Prize tools cover these. WhatsApp, Meta, and banks never ask for KYC via forwarded messages or random links. Lottery scams ask for a 'processing fee' or 'tax' before releasing fake winnings. Paste the full message including any links or phone numbers. If the score is high or critical, do not click links, do not pay, and block the sender.",
      },
      {
        q: "Can you verify a UPI ID before I pay?",
        a: "Yes — use Before Paying. Enter the VPA (name@bank), amount context, and any message from the requester. We flag personal VPAs for business payments, mismatch names, and common scam narratives. Always verify the payee name shown inside your UPI app (PhonePe, GPay, Paytm) matches who you intend to pay — scammers often send collect requests with misleading display names.",
      },
      {
        q: "Can you check phone numbers from +92 or other countries?",
        a: "Yes — Phone Number tool flags high-risk international prefixes (+92 Pakistan, +234 Nigeria, +880 Bangladesh, and others) commonly used in scams targeting Indians. A foreign number does not always mean fraud (relatives abroad, legitimate businesses), but unexpected WhatsApp KYC or lottery calls from these codes are a major red flag. Combine our check with Truecaller or your phone's spam filter for best protection.",
      },
      {
        q: "Do you check job, task, and Telegram earning scams?",
        a: "Yes — Job Offer, Part-Time Task, and Telegram Scam tools cover registration-fee jobs, 'like and earn' schemes, paid Telegram groups, and fake HR on WhatsApp. Legitimate employers do not ask for upfront fees via UPI for 'training' or 'verification'. Telegram channels promising daily ₹5,000–₹10,000 for simple tasks are almost always advance-fee fraud. Never pay to 'unlock' earnings.",
      },
      {
        q: "What about investment and crypto scams?",
        a: "Use Investment Offer and Crypto & Wallet tools. Red flags include guaranteed returns, pressure to invest quickly, WhatsApp/Telegram 'stock tips', and links to unregistered trading apps. Verify any advisor or platform on sebi.gov.in directly — do not use links sent in messages. Crypto scams often start with small withdrawals to build trust, then trap larger deposits.",
      },
      {
        q: "Can I check a screenshot or voice note?",
        a: "Yes. Screenshot tool accepts image upload (we extract text via OCR) or pasted text if you already copied it. Voice note tool accepts a transcript — use your phone's speech-to-text or type what was said. Voice clones and AI-generated audio are hard to detect from text alone; if a 'relative' calls from a new number asking for money, call back on their known number before sending anything.",
      },
      {
        q: "Can you check IRCTC ticket or Tatkal agent messages?",
        a: "Yes — IRCTC & Train Ticket tool. Book tickets only at irctc.co.in or the official IRCTC app — never through agents who ask for UPI payment via SMS links. Fake 'Tatkal confirmation', refund, and cancellation messages with payment links are extremely common, especially during festival season. Verify PNR status only on the official site.",
      },
      {
        q: "Someone on OLX wants me to refund extra money — is that normal?",
        a: "No — this is one of India's most common marketplace scams. Use OLX & Marketplace Buyer tool. A buyer 'accidentally' sends extra via UPI, asks you to refund the difference, then reverses or disputes the original payment — you lose both the goods and the refund. Never refund 'overpayments' outside the platform's official flow. Insist on in-person cash or platform escrow only.",
      },
      {
        q: "I got a UPI collect request I didn't expect — what do I do?",
        a: "Do not approve it — ever, even for ₹1. Use UPI Collect Request tool and paste the request details. Collect requests pull money from your account; scammers use small test amounts to verify active accounts, then send larger requests. Decline in your UPI app, block the VPA, and never enter UPI PIN to 'see' or 'reject' a request. Your bank never needs a collect request to 'verify' your account.",
      },
      {
        q: "A friend messaged from a new number asking for urgent money — real?",
        a: "Often not — use Friend in Emergency tool. Scammers hack or clone WhatsApp accounts, or impersonate relatives from new numbers ('lost my phone, send ₹20,000 urgently'). Always call the person on their old saved number or video-call a known contact before sending money. Ask a question only they would know. Genuine emergencies are rare; urgency plus new number is a classic pattern.",
      },
      {
        q: "Can you check fake traffic challan or e-challan SMS?",
        a: "Yes — Traffic Challan tool. Fake challan SMS with payment links spike around holidays. Verify only on official Parivahan (parivahan.gov.in) or your state transport department website — type the URL yourself. Police do not send challan payment links via random SMS domains. Never pay through links in unsolicited messages.",
      },
      {
        q: "Is this Netflix or Hotstar renewal email real?",
        a: "Use Subscription & OTT Renewal tool. Scammers send fake renewal emails and SMS with links to phishing pages that steal card details. Manage Netflix, Hotstar, Amazon Prime, and other subscriptions only inside the official app or by typing the official website. Check the sender email domain carefully — legitimate services use their own domains, not Gmail or random .in sites.",
      },
      {
        q: "Someone shared stock tips on Telegram — can you check?",
        a: "Yes — Demat & Stock Tips and Investment Offer tools. 'Pump and dump' groups promote low-volume stocks, then sell when followers buy — you lose money. SEBI-registered advisors do not operate via anonymous Telegram channels asking for upfront fees. Verify registration on sebi.gov.in; never trade on apps linked from WhatsApp or Telegram without independent verification.",
      },
      {
        q: "Can you check forex or binary trading app pitches?",
        a: "Yes — Forex & Binary Trading tool. Many platforms targeting Indians via Instagram and WhatsApp lack proper SEBI/RBI regulation. Promises of fixed daily returns, 'account managers' on Telegram, and pressure to deposit more to 'unlock' withdrawals are classic fraud signs. If you cannot verify the entity on official regulator websites, treat it as high risk.",
      },
      {
        q: "I got an RTO or failed delivery message — is it real?",
        a: "Use RTO & Failed Delivery or Courier tools. Fake 'delivery failed — pay ₹99 redelivery fee' SMS lead to phishing pages or UPI fraud. Check tracking on the courier's official website (Delhivery, Blue Dart, India Post) using the tracking ID from your original order confirmation — not from the suspicious SMS. Amazon and Flipkart handle redelivery through their apps, not random payment links.",
      },
    ],
  },
  {
    title: "Understanding your result",
    items: [
      {
        q: "What do the risk levels mean?",
        a: "Low (typically score 0–29): few or no strong scam patterns — still not 'safe', verify independently. Suspicious (30–59): some warning signs; proceed with caution and double-check. High (60–79): strong scam indicators; do not pay, share OTP, or install apps. Critical (80–100): act immediately — stop the transaction, end the call, and follow the do-not-do list. The exact score and signals explain why you landed in that band.",
      },
      {
        q: "Why does a clean message still show low risk instead of safe?",
        a: "We deliberately never label anything '100% safe'. A polite, short message may contain no matched patterns but still be from a scammer testing contact or building trust before the real ask. Low risk means 'we did not find strong evidence of scam' — not 'trust this sender'. Always use official apps and known phone numbers for anything involving money or credentials.",
      },
      {
        q: "What are detected signals?",
        a: "Signals are specific patterns our engine matched in your input — for example 'Fake suspension threat', 'Suspicious URL domain', 'Urgency language', 'International prefix', or 'UPI collect pattern'. Each signal adds to your score and appears in the result so you can understand the reasoning. They also teach you what to look for in future messages without running a check every time.",
      },
      {
        q: "What should I do if result says critical but I think it's real?",
        a: "Pause anyway — five minutes of verification beats losing lakhs. Hang up if on a call. Verify through a channel you initiate: call your bank on the number on your debit card, visit the official .gov.in site, or open the app from the Play Store/App Store directly. Scammers exploit urgency; real banks and agencies give you time. If still unsure after independent verification, ask a trusted family member before acting.",
      },
      {
        q: "Can two different tools give different results for the same content?",
        a: "Yes, slightly. Each tool passes a category hint that prioritises rules relevant to that scam type — Government Notice weighs impersonation patterns more heavily than Check Link. The core engine is the same, but signals and advice may differ. For best results, pick the tool closest to what you received. If scores differ, trust the higher-risk result and verify anyway.",
      },
      {
        q: "Should I still call the police if the score is low?",
        a: "If you already lost money, shared OTP, or feel physically threatened — report regardless of our score. Call Cyber Helpline 1930, file at cybercrime.gov.in, and contact your bank's fraud desk immediately. Our tool is designed to help before you act; it is not a substitute for law enforcement, legal advice, or bank fraud investigation. Low score does not mean 'no crime occurred'.",
      },
    ],
  },
  {
    title: "Limits & technical",
    items: [
      {
        q: "Why did I hit a rate limit?",
        a: "Anonymous users get 5 free checks per day per IP address to prevent abuse and keep the service free for genuine users. If you see a rate-limit message, wait until the next day or try from a different network. We are building free accounts (with mobile apps) for higher limits and saved history. If you hit the limit during an emergency, ask a family member to run the check from their device.",
      },
      {
        q: "Why did my check fail or show an error?",
        a: "Common causes: internet connection dropped, input too short (minimum ~3 characters), or the safety API is temporarily unavailable. If you self-host, ensure the backend is running at the configured API URL. Try refreshing, shortening very long pasted text, or switching from image upload to pasted text. Persistent errors — contact us at support@digitalfraudsafe.in with the tool name and approximate time.",
      },
      {
        q: "Can I check QR codes by uploading an image?",
        a: "Not yet for direct QR decoding. Paste the URL or UPI string the QR opened after scanning with your phone's camera — then use Check Link or Before Paying. Image-based QR scanning is planned for a future update. Never scan unknown QR codes in public places or pay through QR shared by strangers without verifying the payee name in your UPI app.",
      },
      {
        q: "Is Hindi language supported?",
        a: "Yes for pasted content — you can submit messages in Hindi, Hinglish, or mixed English-Hindi. Our rules match many Indian scam phrases in Devanagari and romanised form (e.g. 'KYC band ho jayega', 'digital arrest', 'mat batana'). The website UI is primarily in English today; improved Hindi interface labels are planned. Typing in Hindi uses proper Devanagari font rendering in check forms and results.",
      },
      {
        q: "Can I share results with family on WhatsApp?",
        a: "Yes — completed checks include a Share on WhatsApp button with your risk level, a short summary, and a link to the full result. Useful for warning parents or seniors about a suspicious message they forwarded. The link works without an account. Remind family never to share OTP or pay based only on a shared result — they should read the signals and verify independently.",
      },
      {
        q: "How is Digital Guardian different from Truecaller or spam filters?",
        a: "Truecaller and phone spam filters identify callers and block known spam numbers — they do not read full message content, payment context, or scam scripts. Digital Guardian analyzes what was said or written: URLs, UPI IDs, government impersonation language, job scam patterns, and more. Use both together — Truecaller for incoming calls, Digital Guardian before you click, pay, or share OTP.",
      },
      {
        q: "Does the website work without the backend API?",
        a: "The website loads without the API, but scam checks require the safety engine backend to analyze your input. Visitor stats use a local fallback. For local development, run the API (default localhost:5080) alongside the web app. In production, checks run against our hosted safety engine — if it is down, you will see an error instead of a fake result.",
      },
      {
        q: "Can businesses or NGOs use this for customers?",
        a: "Yes — banks, cooperatives, housing societies, and NGOs can link to our free tools for customer awareness and pre-payment checks. Contact support@digitalfraudsafe.in for partnership, embed options, or bulk awareness campaigns planned in later phases. Do not present our results as your organisation's official fraud decision — they are advisory only.",
      },
      {
        q: "Do you store data outside India?",
        a: "Digital Guardian is designed India-first — infrastructure and data handling aim to keep processing and storage within India where feasible. Exact providers and regions may evolve as we scale; current details are in our Privacy Policy. We do not sell data overseas for advertising. If this matters for your organisation, read the policy or contact us for deployment questions.",
      },
      {
        q: "What browsers and devices are supported?",
        a: "Any modern browser on Android, iPhone, tablet, or desktop — Chrome, Safari, Firefox, Edge. No app install required for web checks. The site is responsive and works on 4G/5G mobile connections. For best OCR results on screenshots, use clear, uncropped images with readable text. JavaScript must be enabled.",
      },
    ],
  },
  {
    title: "If you were scammed",
    items: [
      {
        q: "Can Digital Guardian recover my lost money?",
        a: "No — we are not a bank, payment gateway, or law enforcement agency and cannot reverse UPI, card, or wire transfers. Speed matters: call your bank's 24×7 fraud helpline immediately, share transaction IDs, and ask to block further debits. File a complaint at cybercrime.gov.in and call 1930. Preserve all screenshots, chat logs, phone numbers, and UPI references for the investigation.",
      },
      {
        q: "Where do I report a scam in India?",
        a: "Primary channels: National Cyber Crime Reporting Portal (cybercrime.gov.in) and Cyber Crime Helpline 1930 (available 24/7). For financial fraud, also report to your bank and local police if advised. Save evidence before blocking: screenshots, full message text, sender numbers, UPI transaction IDs, and any app install records. FIR may be required for larger amounts — the portal guides you through the process.",
      },
      {
        q: "I already shared my OTP — what now?",
        a: "Act within minutes: call your bank's fraud helpline (number on card or passbook), block debit/credit cards, disable UPI on all apps, and change net-banking passwords from a different trusted device. Check recent transactions for unauthorised transfers. File at cybercrime.gov.in with exact time and amount. Do not share another OTP with anyone claiming to 'help reverse' the fraud — that is a follow-up scam.",
      },
      {
        q: "Someone installed AnyDesk on my phone — what do I do?",
        a: "Disconnect from Wi‑Fi and mobile data immediately. Uninstall AnyDesk, TeamViewer, QuickSupport, or any remote-access app you did not install yourself. From a clean device, change all banking and email passwords; enable two-factor authentication. Call your bank to monitor for unauthorised access. Report to cybercrime.gov.in — remote access is commonly used in digital arrest and refund scams to watch you enter OTP.",
      },
      {
        q: "I approved a UPI collect request by mistake — can I reverse it?",
        a: "Contact your bank's fraud helpline immediately with the UPI transaction reference (UTR). UPI transfers are usually instant and reversal depends on timing, recipient bank cooperation, and whether funds are still in the scammer's account — success is not guaranteed. Acting within minutes improves chances. Also file on cybercrime.gov.in. Future prevention: never approve unexpected collect requests, even for ₹1.",
      },
      {
        q: "I paid a scammer already — will checking here help get money back?",
        a: "Running a check now helps confirm it was a scam and gives you shareable evidence (signals, score) for your police and bank complaint — but it does not trigger refunds. Focus on bank fraud desk, cybercrime.gov.in, and 1930. Do not pay anyone who promises to 'recover' your money for a fee — recovery scams target victims twice. Block the scammer after saving proof.",
      },
      {
        q: "Should I block the scammer's number?",
        a: "Yes — after screenshotting chats and saving numbers for your complaint. Blocking stops further harassment but scammers rotate numbers and SIMs quickly. Report the pattern on cybercrime.gov.in so authorities can track campaigns. Warn family members about the same script. Consider enabling spam filtering (Truecaller, Jio/Google spam protection) in addition to blocking individual numbers.",
      },
    ],
  },
  {
    title: "Mobile apps & future",
    items: [
      {
        q: "When will Android and iOS apps launch?",
        a: "Target launch is Q1 2027. Planned features include Scam Mode (one-tap check during suspicious calls), family alerts for high-risk results, caller screening hints, push notifications for new scam patterns, and 90-day check history. See the Mobile apps section on our home page for the full roadmap. Email support@digitalfraudsafe.in if you want early access or beta testing updates.",
      },
      {
        q: "Will there be a paid plan?",
        a: "Core safety checking will stay free on web and app — same as today. Optional PROTECT tier may add subscription features in later phases: proactive caller screening, family member alerts, higher daily limits, and priority support. Free users will always be able to run essential scam checks without payment. We will announce pricing clearly before any paid feature launches.",
      },
    ],
  },
] as const;

type FaqItem = { q: string; a: string };

/** Flat list for simple consumers */
export const FAQ_ITEMS: FaqItem[] = FAQ_SECTIONS.flatMap((s) => [...s.items]);

/** URL slug for SEO FAQ pages */
export function faqSlug(question: string): string {
  return question
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-")
    .slice(0, 80);
}

export const TRUST_POINTS = [
  "Rule-based analysis — no false certainty",
  "Never claims 100% safe",
  "No OTP, UPI PIN, or password collection",
] as const;

export const SUCCESS_STORIES = [
  {
    icon: "🏛️",
    persona: "Retired teacher · Pune",
    title: "Digital arrest call — did not pay ₹80,000",
    story:
      "On a video call, scammers posing as CBI officers said her account was linked to money laundering and demanded immediate UPI payment. Her son pasted the threat into Government Notice — critical risk, with signals for impersonation and payment demand. She hung up and filed on cybercrime.gov.in instead of transferring.",
    toolSlug: "government-notice",
    toolLabel: "Government Notice",
    riskLevel: "critical" as const,
    outcome: "₹80,000+ not lost",
  },
  {
    icon: "📱",
    persona: "College student · Bengaluru",
    title: "WhatsApp KYC link — closed before clicking",
    story:
      "A forwarded message claimed her WhatsApp would be blocked in 24 hours unless she verified KYC via a link. She ran WhatsApp Check before tapping — high risk score flagged fake suspension language and a suspicious domain. She deleted the message and warned her hostel group.",
    toolSlug: "whatsapp",
    toolLabel: "WhatsApp Check",
    riskLevel: "high" as const,
    outcome: "Phishing link avoided",
  },
  {
    icon: "💳",
    persona: "Kirana shop owner · Lucknow",
    title: "Surprise UPI collect — declined ₹15,000",
    story:
      "After approving a ₹1 'verification' collect from an unknown VPA, a ₹15,000 collect request appeared minutes later. He pasted both into UPI Collect Request — critical score on the large request. He declined, blocked the VPA, and switched to cash-only for unknown buyers that week.",
    toolSlug: "upi-collect",
    toolLabel: "UPI Collect Request",
    riskLevel: "critical" as const,
    outcome: "₹15,000 collect declined",
  },
  {
    icon: "🛒",
    persona: "OLX seller · Chennai",
    title: "Overpayment refund trap — kept the goods",
    story:
      "A buyer sent ₹26,000 for a ₹24,000 phone, then pleaded for ₹2,000 back via a different UPI ID while 'confirming' the sale. OLX & Marketplace Buyer flagged the classic overpayment pattern. She refused the refund, kept the phone, and reported the buyer on OLX.",
    toolSlug: "olx-buyer",
    toolLabel: "OLX & Marketplace Buyer",
    riskLevel: "high" as const,
    outcome: "Double-loss scam avoided",
  },
  {
    icon: "💼",
    persona: "Fresh graduate · Delhi NCR",
    title: "Work-from-home job — no ₹3,500 'registration'",
    story:
      "A Telegram HR contact offered ₹25,000/month for data entry after a ₹3,500 registration fee via UPI. Job Offer check returned high risk — upfront fee, unknown recruiter, guaranteed income language. He asked for a company GST invoice instead; the recruiter blocked him.",
    toolSlug: "job",
    toolLabel: "Job Offer",
    riskLevel: "high" as const,
    outcome: "₹3,500 fee not paid",
  },
  {
    icon: "👨‍👩‍👧",
    persona: "Software engineer · Hyderabad",
    title: "Shared a check — parents skipped AnyDesk install",
    story:
      "His parents got a 'Flipkart refund' call asking them to install AnyDesk. He couldn't call back in time, so he pasted the SMS into Check Message from abroad and shared the critical result on family WhatsApp. They unplugged Wi‑Fi, uninstalled nothing (hadn't installed yet), and waited for him to call the bank.",
    toolSlug: "message",
    toolLabel: "Check Message",
    riskLevel: "critical" as const,
    outcome: "Remote-access scam stopped",
  },
] as const;

export function formatCount(n: number): string {
  return new Intl.NumberFormat("en-IN").format(n);
}

export const HERO_EXAMPLE_RESULTS = [
  {
    label: "Digital arrest",
    level: "CRITICAL",
    snippet: "CBI digital arrest — pay ₹50,000 immediately or face arrest…",
    score: 94,
    signals: ["Gov impersonation", "Payment demand", "Threat of arrest"],
    badge: "bg-red-100 text-red-700",
    snippetBox: "bg-red-50 border-red-100 text-red-900",
    scoreColor: "text-red-600",
  },
  {
    label: "WhatsApp KYC",
    level: "HIGH",
    snippet: "Your WhatsApp will be suspended in 24 hrs. Verify KYC here…",
    score: 78,
    signals: ["Fake suspension threat", "Suspicious link", "Urgency language"],
    badge: "bg-orange-100 text-orange-700",
    snippetBox: "bg-orange-50 border-orange-100 text-orange-900",
    scoreColor: "text-orange-600",
  },
  {
    label: "UPI collect",
    level: "CRITICAL",
    snippet: "Payment request ₹15,000 from unknown merchant — approve now…",
    score: 88,
    signals: ["Unexpected collect", "Unknown sender", "High amount"],
    badge: "bg-red-100 text-red-700",
    snippetBox: "bg-red-50 border-red-100 text-red-900",
    scoreColor: "text-red-600",
  },
  {
    label: "AnyDesk refund",
    level: "CRITICAL",
    snippet: "Install AnyDesk for instant Flipkart refund of ₹4,999…",
    score: 91,
    signals: ["Remote access request", "Refund bait", "App install push"],
    badge: "bg-red-100 text-red-700",
    snippetBox: "bg-red-50 border-red-100 text-red-900",
    scoreColor: "text-red-600",
  },
  {
    label: "Fake loan app",
    level: "HIGH",
    snippet: "Loan approved! Pay ₹2,500 processing fee to instant-cash@upi…",
    score: 82,
    signals: ["Upfront fee demand", "Unknown UPI ID", "Guaranteed approval"],
    badge: "bg-orange-100 text-orange-700",
    snippetBox: "bg-orange-50 border-orange-100 text-orange-900",
    scoreColor: "text-orange-600",
  },
  {
    label: "Lottery / KBC",
    level: "HIGH",
    snippet: "Congratulations! You won ₹25 lakh — pay ₹8,000 tax to claim…",
    score: 76,
    signals: ["Unsolicited prize", "Tax/fee upfront", "Too good to be true"],
    badge: "bg-orange-100 text-orange-700",
    snippetBox: "bg-orange-50 border-orange-100 text-orange-900",
    scoreColor: "text-orange-600",
  },
  {
    label: "Friend emergency",
    level: "HIGH",
    snippet: "Hi ma, new number. Urgent — need ₹20,000 for hospital, will return tomorrow…",
    score: 84,
    signals: ["New number claim", "Urgent money ask", "Emotional pressure"],
    badge: "bg-orange-100 text-orange-700",
    snippetBox: "bg-orange-50 border-orange-100 text-orange-900",
    scoreColor: "text-orange-600",
  },
  {
    label: "Courier / customs",
    level: "SUSPICIOUS",
    snippet: "DHL parcel held — pay ₹1,850 customs clearance fee via link…",
    score: 62,
    signals: ["Unexpected parcel", "Fee via link", "Spoofed brand name"],
    badge: "bg-amber-100 text-amber-800",
    snippetBox: "bg-amber-50 border-amber-100 text-amber-900",
    scoreColor: "text-amber-600",
  },
] as const;

export const TRENDING_SCAMS = [
  { icon: "🏛️", title: "Digital arrest", desc: "Fake CBI/ED/Police video calls demanding UPI payment", tool: "/check/government-notice", level: "Critical" },
  { icon: "📱", title: "WhatsApp KYC", desc: "Account suspension threats with malicious links", tool: "/check/whatsapp", level: "High" },
  { icon: "🖥️", title: "AnyDesk refund", desc: "Remote-access apps used to drain bank accounts", tool: "/check/remote-access", level: "Critical" },
  { icon: "💳", title: "Fake loan apps", desc: "Upfront processing fees via unknown UPI IDs", tool: "/check/loan-app", level: "High" },
  { icon: "📦", title: "Courier customs fee", desc: "Pay-to-release parcel SMS with phishing links", tool: "/check/courier", level: "Suspicious" },
  { icon: "⭐", title: "Part-time task scam", desc: "Like-and-earn, product rating deposit fraud", tool: "/check/part-time-task", level: "High" },
  { icon: "🎰", title: "Lottery & KBC", desc: "Fake prize wins demanding tax or delivery fees", tool: "/check/lottery-prize", level: "High" },
  { icon: "📥", title: "UPI collect scam", desc: "Unexpected payment requests that drain your account", tool: "/check/upi-collect", level: "Critical" },
  { icon: "🆘", title: "Friend emergency", desc: "Hijacked WhatsApp asking for urgent UPI transfer", tool: "/check/friend-emergency", level: "High" },
] as const;

export const SAFETY_TIPS = [
  { icon: "🛑", title: "Pause before paying", text: "Scammers create urgency. Take 60 seconds to check here first." },
  { icon: "📵", title: "Hang up, call back", text: "Use the official number on your bank card — not one from the caller." },
  { icon: "👨‍👩‍👧", title: "Ask someone you trust", text: "A second opinion breaks isolation tactics used in digital arrest scams." },
  { icon: "🔗", title: "Don't click links", text: "Open apps directly. Type official URLs yourself." },
  { icon: "🔐", title: "Never share OTP", text: "Banks, UPI apps, and government agencies never ask for OTP over call, SMS, or WhatsApp." },
  { icon: "🖥️", title: "No remote-access apps", text: "Never install AnyDesk, TeamViewer, or similar at a caller's request — a top digital-arrest tactic." },
] as const;

export const WHO_ITS_FOR = [
  { icon: "👴", title: "Seniors & parents", desc: "Simple check before acting on suspicious calls or WhatsApp forwards." },
  { icon: "👨‍💼", title: "Working professionals", desc: "Verify phishing emails, fake job offers, and investment pitches quickly." },
  { icon: "👨‍👩‍👧", title: "Families", desc: "Help protect parents remotely — share check results on WhatsApp." },
  { icon: "🎓", title: "Students", desc: "Check internship scams, Telegram job offers, and social media sellers." },
] as const;
