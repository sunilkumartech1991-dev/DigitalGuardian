import { authHeaders, getAccessToken, refreshSession } from "@/lib/auth";

export const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5080/api/v1";

export type CheckType =
  | "message"
  | "url"
  | "screenshot"
  | "phone"
  | "qr"
  | "payment";

export type CategoryHint =
  | "general"
  | "whatsapp_sms"
  | "government_impersonation"
  | "investment"
  | "job"
  | "upi_payment";

export type InputMode = "textarea" | "url" | "phone" | "payment" | "file" | "screenshot";

export type RiskLevel = "low" | "suspicious" | "high" | "critical";

export interface CheckResponse {
  id: string;
  status: "processing" | "completed" | "failed";
  risk_score: number;
  risk_level: RiskLevel;
  scam_category?: string;
  detected_signals: string[];
  do_not: string[];
  recommended_actions: string[];
  confidence_note: string;
  reporting_links: { label: string; url: string }[];
  share_url?: string;
  extracted_text?: string;
  status_message?: string;
  created_at: string;
}

export type ToolCategory =
  | "messages"
  | "payments"
  | "links"
  | "identity"
  | "money_jobs";

export interface ToolConfig {
  slug: string;
  title: string;
  headline: string;
  subhead: string;
  checkType: CheckType;
  categoryHint: CategoryHint;
  category: ToolCategory;
  inputMode: InputMode;
  icon: string;
  accent: string;
  placeholder?: string;
  examples: string[];
  education: string[];
  badge?: string;
}

export const TOOLS: ToolConfig[] = [
  {
    slug: "message",
    title: "Check Message",
    headline: "Is this message a scam?",
    subhead: "Paste any SMS, email, or text — get a quick risk assessment",
    checkType: "message",
    categoryHint: "general",
    category: "messages",
    inputMode: "textarea",
    icon: "💬",
    accent: "from-blue-500 to-indigo-600",
    placeholder: "Paste the full message here…",
    examples: [
      "Your account will be blocked in 24 hours. Click to verify immediately.",
      "Courier held at customs — pay ₹999 to release your parcel.",
      "CBI Cyber Cell se baat kar raha hoon. 2 ghante mein arrest warrant. Kisi ko mat batana.",
    ],
    education: [
      "Scammers create urgency so you don't think clearly.",
      "Banks never ask for OTPs or PINs over SMS or WhatsApp.",
      "When in doubt, check before you click or pay.",
    ],
  },
  {
    slug: "whatsapp",
    title: "WhatsApp Check",
    headline: "Is this WhatsApp message fake?",
    subhead: "Long-press the message → Copy → Paste here",
    checkType: "message",
    categoryHint: "whatsapp_sms",
    category: "messages",
    inputMode: "textarea",
    icon: "📱",
    accent: "from-green-500 to-emerald-600",
    badge: "Popular",
    placeholder: "Paste the WhatsApp message…",
    examples: [
      "WhatsApp KYC update required — your account will be suspended.",
      "Congratulations! You won ₹25,000 — pay ₹199 processing fee.",
    ],
    education: [
      "Scams often come from unknown international numbers (+92, +234).",
      "Forwarded messages with many forwards can be scam chains.",
      "Open official apps directly — never via links in messages.",
    ],
  },
  {
    slug: "government-notice",
    title: "Government Notice",
    headline: "Is this government notice real?",
    subhead: "Digital arrest, CBI, RBI, ED, Police — verify before you act",
    checkType: "message",
    categoryHint: "government_impersonation",
    category: "messages",
    inputMode: "textarea",
    icon: "🏛️",
    accent: "from-red-500 to-rose-600",
    badge: "High risk",
    placeholder: "Paste the notice or threat message…",
    examples: [
      "This is CBI officer. You are under digital arrest. Pay fine via UPI.",
      "RBI: Your account frozen due to illegal transaction. Verify immediately.",
    ],
    education: [
      "Legitimate agencies never arrest or demand payment via video call — this pattern is always fraud.",
      "Government agencies never demand immediate UPI payment over phone.",
      "End the call and speak to someone you trust.",
    ],
  },
  {
    slug: "email",
    title: "Email & Phishing",
    headline: "Is this email a phishing scam?",
    subhead: "Paste suspicious emails about bank alerts, refunds, or KYC",
    checkType: "message",
    categoryHint: "general",
    category: "messages",
    inputMode: "textarea",
    icon: "📧",
    accent: "from-sky-500 to-blue-600",
    placeholder: "Paste the email subject and body…",
    examples: [
      "Your SBI account will be suspended — verify via link below.",
      "Tax refund approved — share bank details to receive payment.",
    ],
    education: [
      "Check the sender address carefully — scammers use lookalike domains.",
      "Banks never ask you to click email links to verify accounts.",
    ],
  },
  {
    slug: "otp-aadhaar",
    title: "OTP & Aadhaar",
    headline: "Is this OTP / Aadhaar request a scam?",
    subhead: "Verify before sharing OTP, Aadhaar, or PAN details",
    checkType: "message",
    categoryHint: "general",
    category: "identity",
    inputMode: "textarea",
    icon: "🔐",
    accent: "from-orange-500 to-red-500",
    badge: "Critical",
    placeholder: "Paste the message asking for OTP or Aadhaar…",
    examples: [
      "Share OTP sent to your mobile for KYC verification.",
      "Send Aadhaar and PAN photo to complete SIM reactivation.",
    ],
    education: [
      "Never share OTP with anyone — not even someone claiming to be your bank.",
      "Aadhaar/PAN should not be sent to unknown WhatsApp numbers.",
    ],
  },
  {
    slug: "bank-call",
    title: "Fake Bank Alert",
    headline: "Is this bank message or call script real?",
    subhead: "SBI, HDFC, ICICI impersonation — SMS, call, or WhatsApp",
    checkType: "message",
    categoryHint: "general",
    category: "identity",
    inputMode: "textarea",
    icon: "🏦",
    accent: "from-blue-600 to-slate-700",
    placeholder: "Paste what the caller or message said…",
    examples: [
      "SBI security alert: suspicious transaction detected. Call this number.",
      "Your HDFC debit card blocked — share last 4 digits and OTP.",
    ],
    education: [
      "Banks never ask for full card details or OTP over phone.",
      "Call the number printed on your bank card — not one from the message.",
    ],
  },
  {
    slug: "courier",
    title: "Courier & Parcel",
    headline: "Is this courier / customs message real?",
    subhead: "Fake DHL, India Post, customs fee, parcel held scams",
    checkType: "message",
    categoryHint: "whatsapp_sms",
    category: "messages",
    inputMode: "textarea",
    icon: "📦",
    accent: "from-yellow-500 to-amber-600",
    placeholder: "Paste the courier or customs message…",
    examples: [
      "Your parcel is held at customs — pay ₹999 delivery fee via UPI.",
      "DHL: Package undelivered. Click link to reschedule and pay handling charge.",
    ],
    education: [
      "Real couriers rarely demand UPI payment via random SMS links.",
      "Track packages on the official courier website using your tracking ID.",
    ],
  },
  {
    slug: "remote-access",
    title: "Remote Access",
    headline: "Is this AnyDesk / TeamViewer request a scam?",
    subhead: "Screen-sharing and remote-access fraud — very common in India",
    checkType: "message",
    categoryHint: "general",
    category: "identity",
    inputMode: "textarea",
    icon: "🖥️",
    accent: "from-purple-500 to-fuchsia-600",
    badge: "High risk",
    placeholder: "Paste the message or describe the call…",
    examples: [
      "Install AnyDesk so we can process your refund remotely.",
      "Bank technician needs TeamViewer access to fix your account.",
    ],
    education: [
      "Never install remote-access apps at a stranger's request.",
      "Banks and government never need to see your phone screen.",
    ],
  },
  {
    slug: "phone",
    title: "Phone Number",
    headline: "Check this phone number for warning signs",
    subhead: "Prefix and format checks only — we cannot confirm a number is legitimate",
    checkType: "phone",
    categoryHint: "general",
    category: "identity",
    inputMode: "phone",
    icon: "📞",
    accent: "from-violet-500 to-purple-600",
    placeholder: "+91 98765 43210",
    examples: ["+92XXXXXXXXXX claiming to be SBI", "+91 spoofed bank customer care"],
    education: [
      "Caller ID can be spoofed to look like your bank.",
      "We check prefixes and format — not whether this specific number belongs to a scammer.",
      "Hang up and call the official number from your bank card or website.",
    ],
  },
  {
    slug: "url",
    title: "Check Link",
    headline: "Check this link for scam patterns",
    subhead: "Paste a suspicious URL before you click",
    checkType: "url",
    categoryHint: "general",
    category: "links",
    inputMode: "url",
    icon: "🔗",
    accent: "from-cyan-500 to-blue-600",
    placeholder: "https://suspicious-link.com",
    examples: ["http://bit.ly/secure-sbi-login", "https://rb1-verify-account.in"],
    education: [
      "Watch for misspelled domains — paytm vs pay-tm.",
      "Never enter passwords on links from messages.",
    ],
  },
  {
    slug: "qr",
    title: "QR Code",
    headline: "Check this QR destination for scam patterns",
    subhead: "Paste the URL or UPI string from the QR code",
    checkType: "url",
    categoryHint: "general",
    category: "links",
    inputMode: "url",
    icon: "📷",
    accent: "from-teal-500 to-cyan-600",
    placeholder: "Paste the URL or UPI string from the QR code…",
    examples: ["UPI string from shop QR sticker", "QR linking to fake payment page"],
    education: [
      "Always verify payee name in your UPI app.",
      "Scammers replace legitimate QR codes with their own.",
    ],
  },
  {
    slug: "social-seller",
    title: "Social Media Seller",
    headline: "Is this Instagram / Facebook seller legit?",
    subhead: "Marketplace fraud, advance payment, fake product listings",
    checkType: "message",
    categoryHint: "general",
    category: "links",
    inputMode: "textarea",
    icon: "🛒",
    accent: "from-pink-500 to-purple-600",
    placeholder: "Paste the seller's message or listing text…",
    examples: [
      "Pay 50% advance via UPI — iPhone at 70% discount, limited stock.",
      "Instagram seller: send payment first, delivery in 2 days. No COD.",
    ],
    education: [
      "Too-good-to-be-true prices are a major red flag.",
      "Prefer COD or trusted platforms with buyer protection.",
    ],
  },
  {
    slug: "payment",
    title: "Before Paying",
    headline: "Check this payment before you send money",
    subhead: "Verify UPI ID and context before you transfer money",
    checkType: "payment",
    categoryHint: "upi_payment",
    category: "payments",
    inputMode: "payment",
    icon: "💰",
    accent: "from-amber-500 to-orange-600",
    badge: "Important",
    examples: ["Unknown VPA asking for verification payment", "Refund fee to process your claim"],
    education: [
      "Never pay to 'verify' or 'unlock' your account.",
      "Confirm payee name in your UPI app before paying.",
    ],
  },
  {
    slug: "loan-app",
    title: "Instant Loan App",
    headline: "Check this loan app or offer for scam patterns",
    subhead: "Fake instant loan apps, processing fees, APK download links",
    checkType: "message",
    categoryHint: "general",
    category: "payments",
    inputMode: "textarea",
    icon: "💳",
    accent: "from-lime-600 to-green-700",
    placeholder: "Paste the loan offer message or app name…",
    examples: [
      "Instant loan approved — pay ₹999 processing fee to disburse.",
      "Download our APK for guaranteed ₹50,000 loan in 10 minutes.",
    ],
    education: [
      "Legitimate lenders rarely ask upfront fees via personal UPI to unknown IDs.",
      "Avoid sideloading unknown loan APKs — they may steal data.",
    ],
  },
  {
    slug: "electricity-bill",
    title: "Electricity & Bill Scam",
    headline: "Is this disconnection notice real?",
    subhead: "Fake electricity, gas, broadband bill payment messages",
    checkType: "message",
    categoryHint: "general",
    category: "payments",
    inputMode: "textarea",
    icon: "⚡",
    accent: "from-yellow-400 to-orange-500",
    placeholder: "Paste the bill or disconnection message…",
    examples: [
      "Your electricity connection will be cut today — pay immediately via link.",
      "MSEB: Bill overdue — click to pay and avoid penalty.",
    ],
    education: [
      "Pay bills only through official utility apps or websites.",
      "Disconnection threats with UPI links are commonly used in scams.",
    ],
  },
  {
    slug: "screenshot",
    title: "Screenshot",
    headline: "Check a screenshot",
    subhead: "Upload a screenshot or paste the text — we extract and analyze scam patterns",
    checkType: "screenshot",
    categoryHint: "general",
    category: "messages",
    inputMode: "screenshot",
    icon: "📸",
    accent: "from-pink-500 to-rose-500",
    placeholder: "Or paste the text visible in your screenshot…",
    examples: ["Fake bank notice screenshot text", "Chat screenshot with scammer"],
    education: ["Images are processed for OCR then analyzed. We do not store your image long-term."],
  },
  {
    slug: "investment",
    title: "Investment Offer",
    headline: "Is this investment a scam?",
    subhead: "Trading apps, crypto, guaranteed returns — check first",
    checkType: "message",
    categoryHint: "investment",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "📈",
    accent: "from-emerald-500 to-teal-600",
    placeholder: "Paste the investment offer message…",
    examples: ["Guaranteed 20% monthly returns on crypto", "SEBI-registered trading app — deposit now"],
    education: [
      "No legitimate investment guarantees fixed high returns.",
      "Verify SEBI registration on the official SEBI website.",
    ],
  },
  {
    slug: "job",
    title: "Job Offer",
    headline: "Is this job offer genuine?",
    subhead: "Work-from-home, Telegram jobs, registration fees",
    checkType: "message",
    categoryHint: "job",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "💼",
    accent: "from-indigo-500 to-violet-600",
    placeholder: "Paste the job offer message…",
    examples: ["Pay ₹5000 registration for WFH data entry job", "Telegram recruiter — high pay, no interview"],
    education: [
      "Real employers never ask for upfront registration fees.",
      "Be wary of jobs found only on WhatsApp or Telegram.",
    ],
  },
  {
    slug: "matrimonial",
    title: "Matrimonial & Romance",
    headline: "Is this matrimonial / romance message a scam?",
    subhead: "Fake profiles, gift fees, military romance scams",
    checkType: "message",
    categoryHint: "general",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "💕",
    accent: "from-rose-400 to-pink-600",
    placeholder: "Paste the conversation or profile message…",
    examples: [
      "Send gift fee to confirm matrimonial match on premium portal.",
      "I'm stuck abroad — send money for ticket to meet you in India.",
    ],
    education: [
      "Never send money to someone you haven't met in person.",
      "Matrimonial sites don't ask for gift or verification fees via UPI.",
    ],
  },
  {
    slug: "telegram",
    title: "Telegram Scam",
    headline: "Is this Telegram message or group legit?",
    subhead: "Fake jobs, crypto groups, investment channels on Telegram",
    checkType: "message",
    categoryHint: "job",
    category: "messages",
    inputMode: "textarea",
    icon: "✈️",
    accent: "from-sky-400 to-blue-500",
    placeholder: "Paste the Telegram message…",
    examples: [
      "Join our Telegram channel for guaranteed daily earnings — deposit to start.",
      "Admin: pay registration fee to unlock premium job listings.",
    ],
    education: [
      "Legitimate employers rarely recruit only via Telegram.",
      "Paid groups promising fixed returns are almost always scams.",
    ],
  },
  {
    slug: "lottery-prize",
    title: "Lottery & Prize",
    headline: "Did you really win a lottery or prize?",
    subhead: "KBC, bumper lottery, gift card, and surprise reward scams",
    checkType: "message",
    categoryHint: "whatsapp_sms",
    category: "messages",
    inputMode: "textarea",
    icon: "🎰",
    accent: "from-yellow-500 to-amber-500",
    placeholder: "Paste the prize or lottery message…",
    examples: [
      "Congratulations! You won KBC ₹25 lakh — pay ₹10,000 tax to claim.",
      "You won an iPhone in our festival draw — pay delivery fee via UPI.",
    ],
    education: [
      "You cannot win a lottery you never entered.",
      "Tax or processing fees before prize delivery are always scams.",
    ],
  },
  {
    slug: "tax-refund",
    title: "Tax Refund Scam",
    headline: "Is this income tax refund message real?",
    subhead: "Fake IT department SMS, refund links, and PAN verification",
    checkType: "message",
    categoryHint: "government_impersonation",
    category: "payments",
    inputMode: "textarea",
    icon: "📑",
    accent: "from-emerald-600 to-teal-700",
    placeholder: "Paste the tax refund message…",
    examples: [
      "Income Tax refund of ₹18,400 approved — click link to receive in bank account.",
      "PAN will be blocked — verify immediately via attached form.",
    ],
    education: [
      "Check refunds only on the official incometax.gov.in portal.",
      "IT department does not send refund links via random SMS.",
    ],
  },
  {
    slug: "insurance-policy",
    title: "Insurance & LIC Scam",
    headline: "Is this insurance or LIC message genuine?",
    subhead: "Fake policy lapse, bonus, and premium payment notices",
    checkType: "message",
    categoryHint: "general",
    category: "payments",
    inputMode: "textarea",
    icon: "🛡️",
    accent: "from-teal-600 to-cyan-700",
    placeholder: "Paste the insurance message…",
    examples: [
      "Your LIC policy lapsed — pay premium via UPI to avoid penalty.",
      "Bonus of ₹2 lakh approved — share bank details to credit.",
    ],
    education: [
      "Contact your insurer through official app or registered agent.",
      "Never share policy number and OTP together with unknown callers.",
    ],
  },
  {
    slug: "charity-donation",
    title: "Charity & Donation",
    headline: "Is this charity appeal legitimate?",
    subhead: "Fake disaster relief, temple donations, and crowdfunding fraud",
    checkType: "message",
    categoryHint: "general",
    category: "payments",
    inputMode: "textarea",
    icon: "🤲",
    accent: "from-orange-400 to-amber-500",
    placeholder: "Paste the donation request…",
    examples: [
      "Urgent flood relief — donate to this personal UPI for immediate help.",
      "Temple renovation fund — transfer to secretary personal account.",
    ],
    education: [
      "Verify charities through official websites or known NGOs.",
      "Personal UPI IDs for large appeals are a red flag.",
    ],
  },
  {
    slug: "hospital-bill",
    title: "Hospital & Medical",
    headline: "Is this hospital bill or medical message real?",
    subhead: "Fake emergency bills, surgery payment requests from unknown numbers",
    checkType: "message",
    categoryHint: "general",
    category: "payments",
    inputMode: "textarea",
    icon: "🏥",
    accent: "from-red-400 to-rose-500",
    placeholder: "Paste the medical payment message…",
    examples: [
      "Your relative is in ICU — pay ₹50,000 immediately to this UPI.",
      "Emergency surgery deposit required — transfer now to start treatment.",
    ],
    education: [
      "Call the family member directly on their known number first.",
      "Hospital impersonation scams exploit panic and urgency.",
    ],
  },
  {
    slug: "sextortion",
    title: "Sextortion & Blackmail",
    headline: "Is this blackmail or sextortion message real?",
    subhead: "Webcam blackmail, morphed photos, pay-or-we-leak threats",
    checkType: "message",
    categoryHint: "general",
    category: "identity",
    inputMode: "textarea",
    icon: "⚠️",
    accent: "from-red-600 to-red-800",
    badge: "Critical",
    placeholder: "Paste the threat message (we keep it private)…",
    examples: [
      "We recorded your webcam — pay Bitcoin or we send video to contacts.",
      "Your morphed photos will go viral unless you pay ₹20,000.",
    ],
    education: [
      "Do not pay — paying rarely stops the blackmail.",
      "Report at cybercrime.gov.in and talk to someone you trust.",
    ],
  },
  {
    slug: "fake-support",
    title: "Fake Customer Care",
    headline: "Is this customer care number or message real?",
    subhead: "Google search fake support numbers for banks, wallets, apps",
    checkType: "message",
    categoryHint: "general",
    category: "identity",
    inputMode: "textarea",
    icon: "☎️",
    accent: "from-slate-600 to-zinc-700",
    placeholder: "Paste the support message or number context…",
    examples: [
      "Call our Paytm helpline +91-XXXX — account blocked, verify OTP.",
      "Google result customer care asked me to install AnyDesk for refund.",
    ],
    education: [
      "Fake support numbers appear in search ads and listings.",
      "Use helplines printed on cards or inside official apps only.",
    ],
  },
  {
    slug: "sim-swap",
    title: "SIM Swap Alert",
    headline: "Is this SIM reactivation message a scam?",
    subhead: "Fake SIM block, port-out, and re-KYC messages",
    checkType: "message",
    categoryHint: "general",
    category: "identity",
    inputMode: "textarea",
    icon: "📶",
    accent: "from-indigo-500 to-blue-600",
    placeholder: "Paste the SIM-related message…",
    examples: [
      "Your SIM will be deactivated in 2 hours — share Aadhaar for re-KYC.",
      "Jio: Suspicious activity — confirm OTP to prevent SIM swap.",
    ],
    education: [
      "Telecom KYC is done at official stores or apps — not via random SMS.",
      "SIM swap scams target your OTPs and bank access.",
    ],
  },
  {
    slug: "credit-card",
    title: "Credit Card Scam",
    headline: "Is this credit card message or call real?",
    subhead: "Limit increase, block alerts, reward points expiry fraud",
    checkType: "message",
    categoryHint: "general",
    category: "identity",
    inputMode: "textarea",
    icon: "💳",
    accent: "from-violet-600 to-purple-700",
    placeholder: "Paste the credit card message…",
    examples: [
      "Your credit card blocked — share CVV and OTP to reactivate.",
      "Limit increase approved — pay processing fee to activate new limit.",
    ],
    education: [
      "Banks never ask for CVV or OTP to increase limits.",
      "Call the number on the back of your card if unsure.",
    ],
  },
  {
    slug: "amazon-order",
    title: "Amazon / Flipkart Order",
    headline: "Is this e-commerce order or refund SMS real?",
    subhead: "Fake order confirmations, return refunds, and COD scams",
    checkType: "message",
    categoryHint: "general",
    category: "links",
    inputMode: "textarea",
    icon: "📦",
    accent: "from-orange-500 to-yellow-600",
    placeholder: "Paste the order or refund SMS…",
    examples: [
      "Amazon: Order placed for iPhone ₹89,999 — click if not you.",
      "Flipkart refund pending — enter UPI to receive double payment.",
    ],
    education: [
      "Check orders inside the official Amazon/Flipkart app only.",
      "Refund links via SMS are a common phishing tactic.",
    ],
  },
  {
    slug: "rental-property",
    title: "Rental & Property",
    headline: "Is this rental listing or deposit request legit?",
    subhead: "Fake flat listings, advance deposit before visit scams",
    checkType: "message",
    categoryHint: "general",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "🏠",
    accent: "from-amber-600 to-orange-600",
    placeholder: "Paste the rental message or listing text…",
    examples: [
      "2BHK in Bandra ₹15,000 — pay token amount via UPI to reserve before visit.",
      "Owner abroad — send security deposit, keys will be couriered.",
    ],
    education: [
      "Never pay full deposit before physically visiting the property.",
      "Verify ownership and meet in person when possible.",
    ],
  },
  {
    slug: "crypto-wallet",
    title: "Crypto & Wallet Scam",
    headline: "Is this crypto investment or wallet message a scam?",
    subhead: "Fake exchanges, wallet drain links, USDT doubling schemes",
    checkType: "message",
    categoryHint: "investment",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "₿",
    accent: "from-amber-500 to-yellow-600",
    placeholder: "Paste the crypto message…",
    examples: [
      "Send USDT to this wallet — receive 2x back in 24 hours guaranteed.",
      "Connect wallet via link to claim airdrop tokens.",
    ],
    education: [
      "Wallet connect links can drain all your crypto instantly.",
      "No legitimate scheme doubles crypto in 24 hours.",
    ],
  },
  {
    slug: "part-time-task",
    title: "Part-Time Task Scam",
    headline: "Is this like-and-earn or task job real?",
    subhead: "YouTube rating, product review, Telegram task fraud",
    checkType: "message",
    categoryHint: "job",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "⭐",
    accent: "from-fuchsia-500 to-pink-600",
    badge: "Trending",
    placeholder: "Paste the task job message…",
    examples: [
      "Earn ₹5000 daily — rate products on Amazon, pay deposit to unlock tasks.",
      "Complete 3 tasks to withdraw — recharge account to continue.",
    ],
    education: [
      "Task scams start with small payouts then trap you with deposits.",
      "Never pay to unlock earnings or withdraw task money.",
    ],
  },
  {
    slug: "scholarship",
    title: "Scholarship Scam",
    headline: "Is this scholarship or exam fee message genuine?",
    subhead: "Fake NEET/JEE scholarships, processing fees, document verification",
    checkType: "message",
    categoryHint: "job",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "🎓",
    accent: "from-blue-500 to-indigo-600",
    placeholder: "Paste the scholarship message…",
    examples: [
      "NEET scholarship ₹1 lakh approved — pay ₹999 processing fee.",
      "Upload Aadhaar and pay verification fee to receive grant.",
    ],
    education: [
      "Real scholarships don't ask for upfront fees via UPI.",
      "Verify through official university or government portals.",
    ],
  },
  {
    slug: "visa-passport",
    title: "Visa & Passport Scam",
    headline: "Is this visa or passport message real?",
    subhead: "Fake immigration agents, expedited visa fees, passport renewal fraud",
    checkType: "message",
    categoryHint: "government_impersonation",
    category: "messages",
    inputMode: "textarea",
    icon: "🛂",
    accent: "from-blue-700 to-indigo-800",
    placeholder: "Paste the visa or passport message…",
    examples: [
      "Your visa application rejected — pay penalty via UPI for reconsideration.",
      "Passport expiring — click link for urgent renewal payment.",
    ],
    education: [
      "Use only official passportindia.gov.in or embassy channels.",
      "Agents demanding personal UPI for government services are suspicious.",
    ],
  },
  {
    slug: "voice-note",
    title: "Voice Note & Audio",
    headline: "Check a voice note transcript or audio scam script",
    subhead: "Paste what was said in a suspicious voice message or call",
    checkType: "message",
    categoryHint: "general",
    category: "messages",
    inputMode: "textarea",
    icon: "🎙️",
    accent: "from-purple-500 to-violet-600",
    placeholder: "Type or paste transcript of the voice message…",
    examples: [
      "Voice note claiming to be bank manager asking to call back urgently.",
      "WhatsApp audio about lottery win — type what you heard here.",
    ],
    education: [
      "Voice notes can be AI-generated — don't trust familiar voices alone.",
      "Transcribe and check before acting on audio instructions.",
    ],
  },
  {
    slug: "fake-app",
    title: "Fake App Download",
    headline: "Check this app download link for scam patterns",
    subhead: "Malicious APK links, fake banking or wallet apps",
    checkType: "url",
    categoryHint: "general",
    category: "links",
    inputMode: "url",
    icon: "📲",
    accent: "from-green-600 to-emerald-700",
    placeholder: "Paste the app download URL…",
    examples: [
      "http://fake-paytm.apk/download",
      "Install from this link — not available on Play Store yet.",
    ],
    education: [
      "Install apps only from Google Play or Apple App Store.",
      "Sideloaded APKs can steal SMS, OTP, and banking credentials.",
    ],
  },
  {
    slug: "irctc-ticket",
    title: "IRCTC & Train Ticket",
    headline: "Is this IRCTC message or ticket offer real?",
    subhead: "Fake booking confirmations, refund links, and Tatkal agent scams",
    checkType: "message",
    categoryHint: "general",
    category: "messages",
    inputMode: "textarea",
    icon: "🚂",
    accent: "from-orange-500 to-amber-600",
    placeholder: "Paste the IRCTC SMS, email, or WhatsApp message…",
    examples: [
      "Your PNR cancelled — refund ₹2,400 via this link immediately.",
      "Tatkal agent: pay ₹500 UPI for confirmed berth — limited slots.",
    ],
    education: [
      "Book only at irctc.co.in or the official IRCTC app.",
      "Refunds go back to your original payment method — not random UPI links.",
    ],
  },
  {
    slug: "olx-buyer",
    title: "OLX & Marketplace Buyer",
    headline: "Is this buyer on OLX, Quikr, or Facebook real?",
    subhead: "Overpayment, courier fee, and fake payment screenshot scams",
    checkType: "message",
    categoryHint: "general",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "🛒",
    accent: "from-yellow-500 to-orange-600",
    placeholder: "Paste messages from the buyer…",
    examples: [
      "I sent extra by mistake — refund ₹5,000 to this UPI before I collect.",
      "Pay courier registration fee ₹999 to receive my payment.",
    ],
    education: [
      "Never refund 'extra' money to a buyer you have not verified.",
      "Fake payment screenshots are common — confirm in your bank app only.",
    ],
  },
  {
    slug: "subscription-renewal",
    title: "Subscription & OTT Renewal",
    headline: "Is this Netflix, Hotstar, or app renewal message real?",
    subhead: "Fake OTT, antivirus, and auto-renewal payment links",
    checkType: "message",
    categoryHint: "general",
    category: "messages",
    inputMode: "textarea",
    icon: "📺",
    accent: "from-red-600 to-pink-600",
    placeholder: "Paste the renewal SMS or email…",
    examples: [
      "Netflix account suspended — renew at http://netflix-billing.in",
      "Your antivirus expired — pay ₹299 to avoid data loss.",
    ],
    education: [
      "Manage subscriptions inside the official app or website only.",
      "Legitimate services rarely threaten immediate suspension via SMS links.",
    ],
  },
  {
    slug: "traffic-challan",
    title: "Traffic Challan & E-Challan",
    headline: "Is this traffic or e-challan payment link real?",
    subhead: "Fake police challan SMS and phishing payment pages",
    checkType: "message",
    categoryHint: "government_impersonation",
    category: "messages",
    inputMode: "textarea",
    icon: "🚗",
    accent: "from-slate-600 to-slate-800",
    placeholder: "Paste the challan SMS or message…",
    examples: [
      "Traffic violation detected — pay ₹1,500 fine at echallan-pay.in",
      "Your driving licence will be suspended — pay immediately.",
    ],
    education: [
      "Verify challans on official state transport or Parivahan portals.",
      "Police do not demand instant UPI payment via unknown links.",
    ],
  },
  {
    slug: "demat-trading",
    title: "Demat & Stock Tips",
    headline: "Is this stock tip or demat account message a scam?",
    subhead: "Pump-and-dump groups, fake SEBI registration, account freeze threats",
    checkType: "message",
    categoryHint: "investment",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "📈",
    accent: "from-emerald-600 to-teal-700",
    placeholder: "Paste the trading tip, group invite, or account message…",
    examples: [
      "SEBI registered tip — 300% return in 7 days. Join Telegram group.",
      "Your demat account frozen — verify PAN via this link.",
    ],
    education: [
      "Verify SEBI registration on sebi.gov.in — not via links in messages.",
      "Guaranteed stock returns are a classic pump-and-dump scam pattern.",
    ],
  },
  {
    slug: "upi-collect",
    title: "UPI Collect Request",
    headline: "Is this UPI collect or payment request legitimate?",
    subhead: "Unexpected collect requests, wrong payee name, refund traps",
    checkType: "payment",
    categoryHint: "upi_payment",
    category: "payments",
    inputMode: "payment",
    icon: "📥",
    accent: "from-indigo-500 to-blue-600",
    badge: "Popular",
    placeholder: "Enter UPI ID and describe the collect request…",
    examples: [
      "Collect request for ₹15,000 — says 'refund processing'",
      "Unknown VPA requesting ₹1 — verify account scam",
    ],
    education: [
      "A collect request means money leaves YOUR account if you approve.",
      "Never approve collects from strangers — even for ₹1 'verification'.",
    ],
  },
  {
    slug: "friend-emergency",
    title: "Friend in Emergency",
    headline: "Did a friend really ask for urgent money?",
    subhead: "Hijacked WhatsApp accounts and impersonation of family",
    checkType: "message",
    categoryHint: "whatsapp_sms",
    category: "messages",
    inputMode: "textarea",
    icon: "🆘",
    accent: "from-rose-500 to-red-600",
    placeholder: "Paste the urgent money request message…",
    examples: [
      "Hi it's me — new number. Urgent, send ₹20,000 to this UPI.",
      "Mom I'm in trouble, don't tell dad — need money now.",
    ],
    education: [
      "Call your friend or family on their known number before sending money.",
      "Scammers exploit urgency and shame — pause and verify every time.",
    ],
  },
  {
    slug: "flipkart-delivery",
    title: "Flipkart & E-commerce Delivery",
    headline: "Is this delivery or COD message from Flipkart, Myntra, or Amazon real?",
    subhead: "Fake delivery failures, COD confirmation, and return scams",
    checkType: "message",
    categoryHint: "general",
    category: "links",
    inputMode: "textarea",
    icon: "📦",
    accent: "from-blue-600 to-cyan-600",
    placeholder: "Paste the delivery SMS or WhatsApp message…",
    examples: [
      "Flipkart delivery failed — confirm address at flipkart-delivery.in",
      "Pay ₹49 re-delivery fee to receive your order.",
    ],
    education: [
      "Track orders only in the official app — not via SMS links.",
      "Legitimate COD issues are handled in-app, not through random UPI IDs.",
    ],
  },
  {
    slug: "forex-trading",
    title: "Forex & Binary Trading",
    headline: "Is this forex or trading platform offer legitimate?",
    subhead: "Unregulated apps, deposit bonuses, and withdrawal fee traps",
    checkType: "message",
    categoryHint: "investment",
    category: "money_jobs",
    inputMode: "textarea",
    icon: "💱",
    accent: "from-violet-600 to-purple-700",
    placeholder: "Paste the trading platform pitch or message…",
    examples: [
      "Deposit ₹10,000 — earn ₹50,000 weekly on our forex platform.",
      "Pay 20% tax to withdraw your trading profits.",
    ],
    education: [
      "Many forex apps targeting Indians operate without RBI authorization.",
      "Withdrawal-fee demands after you deposit are a classic exit scam.",
    ],
  },
  {
    slug: "rto-parcel",
    title: "RTO & Failed Delivery",
    headline: "Is this return-to-origin or failed delivery message real?",
    subhead: "Fake RTO notices demanding re-shipping or customs fees",
    checkType: "message",
    categoryHint: "general",
    category: "messages",
    inputMode: "textarea",
    icon: "↩️",
    accent: "from-amber-600 to-orange-700",
    placeholder: "Paste the RTO or failed delivery message…",
    examples: [
      "Parcel RTO — pay ₹599 handling fee to re-dispatch.",
      "India Post: package held, pay customs clearance via UPI.",
    ],
    education: [
      "Cross-check tracking numbers on the courier's official website.",
      "India Post and major couriers do not collect fees via personal UPI IDs.",
    ],
  },
];

export const TOOL_CATEGORIES: {
  id: ToolCategory;
  label: string;
  shortLabel: string;
  icon: string;
  description: string;
}[] = [
  {
    id: "messages",
    label: "Messages & notices",
    shortLabel: "Messages",
    icon: "💬",
    description: "SMS, WhatsApp, Telegram, email, government, courier, IRCTC, challan, RTO, visa, voice",
  },
  {
    id: "identity",
    label: "Identity & access",
    shortLabel: "Identity",
    icon: "🔐",
    description: "OTP, bank calls, credit card, SIM swap, remote access, sextortion, fake support",
  },
  {
    id: "links",
    label: "Links & QR",
    shortLabel: "Links & QR",
    icon: "🔗",
    description: "URLs, QR codes, fake apps, e-commerce delivery SMS",
  },
  {
    id: "payments",
    label: "Payments & bills",
    shortLabel: "Payments",
    icon: "💳",
    description: "UPI, collect requests, loans, tax, insurance, charity, hospital, utility bills",
  },
  {
    id: "money_jobs",
    label: "Money & jobs",
    shortLabel: "Money & jobs",
    icon: "💰",
    description: "Investment, demat, forex, crypto, jobs, tasks, OLX, scholarships, rental, matrimonial",
  },
];

export function getToolsByCategory(category: ToolCategory): ToolConfig[] {
  return TOOLS.filter((t) => t.category === category);
}

export function getTool(slug: string): ToolConfig | undefined {
  return TOOLS.find((t) => t.slug === slug);
}

export class CheckApiError extends Error {
  code?: string;
  constructor(message: string, code?: string) {
    super(message);
    this.code = code;
  }
}

export async function runCheck(body: {
  check_type: CheckType;
  content?: string;
  category_hint?: CategoryHint;
  locale?: string;
  share_base_url?: string;
  payment?: { upi_id?: string; amount?: number; context?: string };
}): Promise<CheckResponse> {
  const payload = {
    checkType: body.check_type,
    content: body.content,
    categoryHint: body.category_hint,
    locale: body.locale ?? "en",
    shareBaseUrl:
      body.share_base_url ??
      (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000"),
    payment: body.payment
      ? {
          upiId: body.payment.upi_id,
          amount: body.payment.amount,
          context: body.payment.context,
        }
      : undefined,
  };

  const token = getAccessToken();
  const endpoint = token ? `${API_BASE_URL}/checks` : `${API_BASE_URL}/public/checks`;
  const headers: Record<string, string> = { "Content-Type": "application/json", ...authHeaders() };

  let res = await fetch(endpoint, {
    method: "POST",
    headers,
    body: JSON.stringify(payload),
  });

  if (res.status === 401 && token) {
    const session = await refreshSession();
    if (session) {
      res = await fetch(`${API_BASE_URL}/checks`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${session.accessToken}`,
        },
        body: JSON.stringify(payload),
      });
    }
  }

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new CheckApiError(err.message ?? "Check failed", err.code);
  }

  return res.json();
}

export async function runScreenshotCheck(body: {
  file: File;
  category_hint?: CategoryHint;
  share_base_url?: string;
}): Promise<CheckResponse> {
  const form = new FormData();
  form.append("image", body.file);
  form.append("categoryHint", body.category_hint ?? "general");
  form.append(
    "shareBaseUrl",
    body.share_base_url ??
      (typeof window !== "undefined" ? window.location.origin : "http://localhost:3000")
  );

  const res = await fetch(`${API_BASE_URL}/public/checks`, {
    method: "POST",
    body: form,
  });

  if (!res.ok) {
    const err = await res.json().catch(() => ({}));
    throw new CheckApiError(err.message ?? "Screenshot check failed", err.code);
  }

  return res.json();
}

export async function waitForCheck(
  id: string,
  options?: { intervalMs?: number; maxAttempts?: number }
): Promise<CheckResponse> {
  const intervalMs = options?.intervalMs ?? 1000;
  const maxAttempts = options?.maxAttempts ?? 30;

  for (let attempt = 0; attempt < maxAttempts; attempt++) {
    const result = await getCheck(id);
    if (result.status !== "processing") return result;
    await new Promise((r) => setTimeout(r, intervalMs));
  }

  throw new Error("Check is still processing. Please refresh in a moment.");
}

export async function submitFeedback(
  checkId: string,
  helpful: boolean,
  comment?: string
): Promise<void> {
  await fetch(`${API_BASE_URL}/checks/${checkId}/feedback`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ helpful, comment, reportedIncorrect: !helpful }),
  });
}

export async function getCheck(id: string): Promise<CheckResponse> {
  const res = await fetch(`${API_BASE_URL}/checks/${id}`, { cache: "no-store" });
  if (!res.ok) throw new Error("Result not found");
  return res.json();
}

export interface SiteStats {
  visitor_count: number;
  checks_completed: number;
}

export async function getStats(): Promise<SiteStats> {
  const res = await fetch(`${API_BASE_URL}/public/stats`, { cache: "no-store" });
  if (!res.ok) throw new Error("Stats unavailable");
  return res.json();
}

export async function recordVisit(sessionId: string): Promise<SiteStats> {
  const res = await fetch(`${API_BASE_URL}/public/stats/visit`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ sessionId }),
  });
  if (!res.ok) throw new Error("Visit not recorded");
  return res.json();
}

export const RISK_CONFIG: Record<
  RiskLevel,
  { label: string; emoji: string; ring: string; bg: string; text: string; border: string }
> = {
  low: {
    label: "Low Risk",
    emoji: "🟢",
    ring: "dg-risk-ring-low",
    bg: "bg-emerald-50 dark:bg-emerald-950/50",
    text: "text-emerald-900 dark:text-emerald-200",
    border: "border-emerald-200 dark:border-emerald-800",
  },
  suspicious: {
    label: "Suspicious",
    emoji: "🟡",
    ring: "dg-risk-ring-suspicious",
    bg: "bg-amber-50 dark:bg-amber-950/40",
    text: "text-amber-950 dark:text-amber-200",
    border: "border-amber-200 dark:border-amber-800",
  },
  high: {
    label: "High Risk",
    emoji: "🟠",
    ring: "dg-risk-ring-high",
    bg: "bg-orange-50 dark:bg-orange-950/40",
    text: "text-orange-950 dark:text-orange-200",
    border: "border-orange-200 dark:border-orange-800",
  },
  critical: {
    label: "Critical Risk",
    emoji: "🔴",
    ring: "dg-risk-ring-critical",
    bg: "bg-red-50 dark:bg-red-950/50",
    text: "text-red-950 dark:text-red-200",
    border: "border-red-300 dark:border-red-800",
  },
};

export interface ContactFormPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
}

export async function submitContactForm(payload: ContactFormPayload): Promise<{ message: string }> {
  const res = await fetch(`${API_BASE_URL}/public/contact`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });

  const data = (await res.json().catch(() => ({}))) as {
    message?: string;
    code?: string;
    support_email?: string;
  };

  if (!res.ok) {
    const fallback = data.support_email ?? "support@digitalfraudsafe.in";
    throw new Error(
      data.message ??
        (res.status === 503
          ? `Contact email is not configured yet. Please email ${fallback} directly.`
          : `Could not send message (HTTP ${res.status}). Try ${fallback} directly.`),
    );
  }

  return { message: data.message ?? "Your message was sent." };
}
