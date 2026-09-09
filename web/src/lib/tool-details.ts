import type { ToolCategory, ToolConfig } from "@/lib/api";
import { TOOLS } from "@/lib/api";

export interface ToolPageDetails {
  about: string;
  whoIsTargeted: string;
  redFlags: string[];
  safeSteps: string[];
  limits: string;
  reportNote: string;
  relatedSlugs: string[];
}

const REPORT =
  "If you lost money or feel threatened, report at cybercrime.gov.in or call Cyber Helpline 1930 — regardless of our check result.";

const LIMITS_BASE =
  "This check uses rule-based pattern matching only — not live database lookups. We cannot confirm something is safe; we flag known scam patterns. Results are guidance, not legal or financial advice.";

function relatedInCategory(tool: ToolConfig, count = 3): string[] {
  return TOOLS.filter((t) => t.category === tool.category && t.slug !== tool.slug)
    .slice(0, count)
    .map((t) => t.slug);
}

/** Per-tool educational content — India-specific, factual, no false guarantees */
const DETAILS: Record<string, Omit<ToolPageDetails, "relatedSlugs">> = {
  message: {
    about:
      "Generic SMS, email, and text scams are the most common entry point for fraud in India — urgency, fake links, and payment demands in a single message. This tool analyzes the full text for known Indian scam patterns.",
    whoIsTargeted: "Anyone who receives unexpected texts — especially seniors, busy professionals, and people acting under time pressure.",
    redFlags: [
      "Urgent deadlines (24 hours, today only, account blocked)",
      "Links to verify, update KYC, or unlock an account",
      "Requests for OTP, PIN, or remote app installation",
      "Unknown sender claiming to be bank, courier, or government",
    ],
    safeSteps: [
      "Do not click links — open your bank or service app directly",
      "Call back using the official number on your card or website",
      "Ask a family member to review before you pay or share codes",
      "Save the message and sender details for reporting",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  whatsapp: {
    about:
      "WhatsApp scams in India include fake KYC warnings, lottery wins, job offers, and forwarded chain messages from compromised accounts. Paste the full message — including any links or phone numbers.",
    whoIsTargeted: "WhatsApp users of all ages; forwarded family group messages are a common infection vector.",
    redFlags: [
      "Messages from +92, +234, or other non-Indian country codes",
      "WhatsApp KYC or account suspension threats",
      "Lottery or prize wins requiring a fee",
      "Messages asking you to forward to 10 groups",
    ],
    safeSteps: [
      "Long-press → Copy the full message before it disappears",
      "Never install apps or APKs sent via WhatsApp links",
      "Verify with the person on their known phone number if they ask for money",
      "Block and report the number inside WhatsApp",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "government-notice": {
    about:
      "Digital arrest scams impersonate CBI, ED, RBI, NCB, or police via video call — demanding secrecy, remote access, and UPI payment. Real agencies never arrest or collect fines over video call or personal UPI.",
    whoIsTargeted: "Seniors, NRIs, and anyone isolated at home who may panic when hearing official-sounding threats.",
    redFlags: [
      "Video call showing uniform or fake ID badge",
      "Threat of arrest, FIR, or account freeze",
      "Instruction not to tell family or disconnect the call",
      "Demand for UPI payment as fine or bail",
    ],
    safeSteps: [
      "Hang up immediately — this pattern is always fraud",
      "Call a trusted family member before doing anything",
      "Never install AnyDesk, TeamViewer, or similar apps",
      "Report the number at cybercrime.gov.in",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  email: {
    about:
      "Phishing emails mimic banks, tax departments, Amazon, and employers — often with login links or invoice attachments. Check suspicious email text before clicking anything.",
    whoIsTargeted: "Office workers, online shoppers, and tax filers during refund or deadline seasons.",
    redFlags: [
      "Sender address that almost matches a real brand (paytm-support.in)",
      "Generic greeting (Dear Customer) with urgent action required",
      "Attachments you did not expect (.html, .zip, invoice)",
      "Links that do not match the official domain when hovered",
    ],
    safeSteps: [
      "Do not click links — type the official website yourself",
      "Check sender domain carefully character by character",
      "Contact the company through official app or helpline",
      "Mark as phishing in your email client",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "otp-aadhaar": {
    about:
      "OTP and Aadhaar verification scams trick you into sharing codes or biometric data — often combined with fake bank or government calls. OTP plus remote access can empty accounts in minutes.",
    whoIsTargeted: "Anyone asked to share OTP for verification, Aadhaar update, or SIM reactivation.",
    redFlags: [
      "Caller or message asking you to read out an OTP",
      "Aadhaar KYC update via link or phone call",
      "OTP received when you did not initiate a transaction",
      "Pressure to share OTP while on a video call",
    ],
    safeSteps: [
      "Never share OTP with anyone — banks never ask for it",
      "If OTP arrived unexpectedly, do not share it; check bank app",
      "Update Aadhaar only at uidai.gov.in or official centres",
      "If shared already, call bank fraud helpline immediately",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "bank-call": {
    about:
      "Fake bank calls claim suspicious activity, card block, or KYC expiry — then ask for OTP, card details, or app installation. Your real bank will never ask for OTP or passwords on an inbound call.",
    whoIsTargeted: "Account holders of all banks; spikes after genuine transaction SMS confuse victims.",
    redFlags: [
      "Caller knows partial account details but asks for OTP",
      "Request to install an app or share screen",
      "Urgent card block unless you verify now",
      "Callback number different from bank's printed helpline",
    ],
    safeSteps: [
      "Hang up and call the number on your debit card",
      "Check recent transactions in your official banking app",
      "Never share OTP, CVV, or UPI PIN on any call",
      "Register for bank SMS alerts for all debits",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  courier: {
    about:
      "Courier scams send SMS about held parcels, customs fees, or delivery failures with phishing links. Legitimate couriers use official tracking — not random UPI IDs for release fees.",
    whoIsTargeted: "Online shoppers expecting deliveries, especially during festival sale seasons.",
    redFlags: [
      "Fee to release a parcel you did not order",
      "Customs clearance via personal UPI ID",
      "Link to confirm address with login page",
      "Small fee (₹49–₹999) to reschedule delivery",
    ],
    safeSteps: [
      "Track only on the courier's official website or app",
      "Do not pay customs to unknown UPI IDs via SMS",
      "Verify unexpected parcels with family who may have ordered",
      "Delete SMS and block sender if suspicious",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "remote-access": {
    about:
      "Remote-access scams use AnyDesk, TeamViewer, or QuickSupport so criminals can see your screen, steal OTPs, and drain accounts. Often paired with fake refund or digital arrest calls.",
    whoIsTargeted: "Anyone told to install screen-sharing for refund, KYC, or technical support.",
    redFlags: [
      "Instruction to install AnyDesk or TeamViewer",
      "Bank or Amazon support asking for remote access",
      "Refund process requiring screen share",
      "Caller stays on line while you install the app",
    ],
    safeSteps: [
      "Never install remote-access apps for a caller",
      "Uninstall immediately if already installed; change all passwords",
      "Use a different device to check bank accounts",
      "Report to bank and cybercrime.gov.in",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  phone: {
    about:
      "This tool checks phone numbers for format and high-risk international prefixes common in scams targeting Indians. It cannot verify whether a specific number belongs to a scammer — caller ID can be spoofed.",
    whoIsTargeted: "Anyone receiving calls from unknown numbers, especially +92, +234, or spoofed Indian numbers.",
    redFlags: [
      "International prefix (+92 Pakistan, +234 Nigeria) claiming Indian bank",
      "Missed call from unknown number prompting callback",
      "Number matches bank helpline but caller asks for OTP",
      "WhatsApp message from new number claiming to be family",
    ],
    safeSteps: [
      "Do not call back unknown international numbers",
      "Verify identity through a number you already trust",
      "Use Truecaller or similar as a hint — not proof of safety",
      "Block and report persistent scam callers",
    ],
    limits:
      "Prefix and format analysis only — we cannot identify individual scam operators or confirm a number is legitimate. Spoofed caller ID is common.",
    reportNote: REPORT,
  },
  url: {
    about:
      "Phishing links mimic bank login, UPI pay, KYC update, or prize claim pages. Paste the full URL before clicking — typosquatting domains (paytm-secure.in) are extremely common.",
    whoIsTargeted: "Anyone who received a link via SMS, WhatsApp, email, or social media.",
    redFlags: [
      "HTTP (not HTTPS) on login-like pages",
      "Misspelled brand names in the domain",
      "Shortened links (bit.ly, tinyurl) hiding destination",
      "IP address instead of domain name",
    ],
    safeSteps: [
      "Do not open the link — use the official app instead",
      "If opened by mistake, do not enter password or OTP",
      "Clear browser history and run antivirus if you entered details",
      "Report URL at cybercrime.gov.in",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  qr: {
    about:
      "QR code scams redirect to malicious UPI collect requests or phishing sites. Paste the URL or UPI string the QR opened — image scanning is coming in a later phase.",
    whoIsTargeted: "Market vendors, parking spots, and anyone scanning QR codes from stickers or messages.",
    redFlags: [
      "QR sticker placed over a legitimate merchant QR",
      "QR in message asking payment to unknown VPA",
      "Scan to receive refund or prize",
      "Collect request triggered after scanning",
    ],
    safeSteps: [
      "Verify payee name inside UPI app before approving",
      "Do not scan QR codes from unsolicited messages",
      "At shops, confirm QR matches the business name shown",
      "Reject collect requests you did not expect",
    ],
    limits:
      "Paste the text/URL from the QR — we do not scan images yet. Always verify payee name in your UPI app before paying.",
    reportNote: REPORT,
  },
  "social-seller": {
    about:
      "Social media seller scams offer heavy discounts on Instagram or Facebook — take advance payment via UPI and disappear. Limited stock and DM-only deals are common hooks.",
    whoIsTargeted: "Young shoppers on Instagram, Facebook Marketplace, and Telegram deal groups.",
    redFlags: [
      "Price far below market with pay-first DM checkout",
      "No verified business account or reviews",
      "Payment only to personal UPI, not platform checkout",
      "Pressure to pay within minutes for limited stock",
    ],
    safeSteps: [
      "Buy through official app checkout when possible",
      "Search seller name plus scam on Google",
      "Avoid full advance payment to unknown VPAs",
      "Use cash on delivery from reputable platforms",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  payment: {
    about:
      "Before paying any UPI ID, check the context — scammers use verification fees, refund traps, and fake merchant names. Always confirm the payee name shown inside your UPI app matches who you intend to pay.",
    whoIsTargeted: "Anyone about to send UPI payment to a new or unknown VPA.",
    redFlags: [
      "Personal UPI ID for government or corporate payment",
      "VPA containing verify, refund, lottery, kyc, secure",
      "Small test payment followed by large collect request",
      "Payee name in app does not match expected recipient",
    ],
    safeSteps: [
      "Confirm payee name in UPI app before entering PIN",
      "Never pay to release a refund or unlock an account",
      "Use official payment links inside apps, not SMS URLs",
      "Save transaction screenshot before and after",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "loan-app": {
    about:
      "Fake loan apps promise instant approval then demand upfront processing fees via UPI before disappearing. Some harass borrowers with morphed photos — report to police if threatened.",
    whoIsTargeted: "People seeking quick personal loans, especially with low credit scores.",
    redFlags: [
      "Upfront fee before loan disbursement",
      "APK download outside Google Play Store",
      "Excessive contacts access or SMS permissions",
      "Threats or harassment after small payment",
    ],
    safeSteps: [
      "Borrow only from RBI-regulated lenders you verify independently",
      "Never pay processing fee to personal UPI IDs",
      "Check app reviews and RBI/NBFC registration",
      "Uninstall and report abusive loan apps to police",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "electricity-bill": {
    about:
      "Fake electricity disconnection SMS threaten power cut unless you pay via a link or UPI ID immediately. Real disconnection notices come through official utility channels with verifiable account numbers.",
    whoIsTargeted: "Households and small businesses, especially before billing due dates.",
    redFlags: [
      "Disconnection within hours unless instant payment",
      "Payment link not on official state discom website",
      "UPI ID in personal name for utility bill",
      "SMS from random number, not official sender ID",
    ],
    safeSteps: [
      "Log in to official discom portal or app to verify bill",
      "Pay only through official website or authorised centres",
      "Call discom helpline from official website",
      "Ignore threats of immediate disconnection via SMS link",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  screenshot: {
    about:
      "Paste text from a suspicious screenshot — fake payment confirmations, chat screenshots, and forged bank alerts are common in marketplace and job scams. Image OCR upload is planned for a future update.",
    whoIsTargeted: "Marketplace sellers, job seekers, and anyone shown a payment proof image.",
    redFlags: [
      "Payment screenshot with mismatched date or amount",
      "Blurry or cropped transaction ID",
      "UPI screenshot showing pending instead of success",
      "Pressure to ship goods before bank credit clears",
    ],
    safeSteps: [
      "Verify payment only in your own bank or UPI app",
      "Never rely on buyer-sent screenshots alone",
      "Wait for official SMS from bank before dispatching goods",
      "Type screenshot text here for pattern check",
    ],
    limits:
      "Paste text manually for now — image OCR is not yet available. We analyze text patterns only.",
    reportNote: REPORT,
  },
  investment: {
    about:
      "Investment scams promise guaranteed high returns via Telegram groups, WhatsApp tips, or fake SEBI registration. Legitimate investments carry risk — guaranteed returns are a major red flag.",
    whoIsTargeted: "Salaried professionals, retirees seeking extra income, and social media users.",
    redFlags: [
      "Guaranteed monthly or weekly returns",
      "Pressure to invest today before slot closes",
      "Unregistered app or Telegram-only operations",
      "Withdrawal blocked until tax or fee paid",
    ],
    safeSteps: [
      "Verify registration on sebi.gov.in directly",
      "Never invest via links from strangers",
      "Consult a registered financial advisor for large sums",
      "If withdrawal fee demanded, stop — likely exit scam",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  job: {
    about:
      "Job scams offer work-from-home roles with registration fees, training deposits, or equipment purchase via UPI. Real employers do not ask for money upfront to hire you.",
    whoIsTargeted: "Students, homemakers, and unemployed job seekers on Naukri, LinkedIn, and WhatsApp.",
    redFlags: [
      "Registration or training fee before starting work",
      "Job offer without interview from unknown company",
      "Salary too high for minimal qualifications",
      "Communication only via Telegram or personal WhatsApp",
    ],
    safeSteps: [
      "Research company on MCA portal and LinkedIn",
      "Never pay to get a job",
      "Verify HR email domain matches company website",
      "Use official job portals with verified listings",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  matrimonial: {
    about:
      "Matrimonial scams build emotional trust then request money for emergencies, travel, or customs fees. Profiles may use stolen photos — video verification helps but is not foolproof.",
    whoIsTargeted: "People using matrimonial sites and apps, and families arranging matches.",
    redFlags: [
      "Match avoids video call or meeting in person",
      "Emergency money request early in relationship",
      "Profile photos look like stock or model images",
      "Story inconsistent across conversations",
    ],
    safeSteps: [
      "Meet with family present in a public place",
      "Never send money to someone you have not met",
      "Reverse-image search profile photos",
      "Involve trusted elders before financial commitments",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  telegram: {
    about:
      "Telegram job and investment groups offer part-time tasks, crypto tips, and paid subscriptions — often leading to deposit fraud or pig-butchering schemes.",
    whoIsTargeted: "Students and young adults seeking online earning opportunities.",
    redFlags: [
      "Paid group entry or deposit to start earning",
      "Like-and-earn or rating tasks with upfront deposit",
      "Admin promises daily income screenshots",
      "Withdrawal requires referral or tax payment",
    ],
    safeSteps: [
      "Leave groups demanding deposits immediately",
      "Never send crypto or UPI to unknown Telegram admins",
      "Report channel to Telegram and cybercrime.gov.in",
      "Use official job platforms instead",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "lottery-prize": {
    about:
      "Lottery and KBC scams claim you won a prize — then demand tax, handling fee, or delivery charge via UPI. You cannot win a contest you never entered.",
    whoIsTargeted: "General public; SMS and WhatsApp broadcasts target millions randomly.",
    redFlags: [
      "Prize from KBC, lottery, or brand you never applied to",
      "Fee required to release winnings",
      "Request for Aadhaar or bank details to claim prize",
      "Celebrity photo used in fake winner announcement",
    ],
    safeSteps: [
      "Ignore — legitimate prizes do not ask for upfront fees",
      "Do not share Aadhaar or bank details",
      "Warn family members who may receive similar messages",
      "Block and report the sender",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "tax-refund": {
    about:
      "Fake income tax refund SMS or email link to phishing pages collecting PAN, Aadhaar, and bank details. Refunds are processed through the official Income Tax portal only.",
    whoIsTargeted: "Tax filers during assessment and refund season (typically mid-year).",
    redFlags: [
      "Refund link via SMS instead of incometax.gov.in",
      "Urgent refund expiry in 24 hours",
      "Request for OTP on fake login page",
      "Refund to unknown UPI instead of bank account on file",
    ],
    safeSteps: [
      "Log in only at incometax.gov.in",
      "Check refund status in official portal after login",
      "Never enter credentials via SMS or email links",
      "Call IT helpline from official website if unsure",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "insurance-policy": {
    about:
      "Fake insurance renewal or lapse notices push payment to personal UPI IDs. Verify policy status through your insurer's app or authorised agent only.",
    whoIsTargeted: "Policyholders of life, health, and vehicle insurance.",
    redFlags: [
      "Policy lapse tonight unless instant UPI payment",
      "Premium discount only via link in SMS",
      "Agent name not in insurer's official agent list",
      "Payment to personal UPI not company VPA",
    ],
    safeSteps: [
      "Open official insurer app or call printed helpline",
      "Verify agent license on insurer website",
      "Pay through official portal or branch",
      "Keep policy document number for verification calls",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "charity-donation": {
    about:
      "Fake charity appeals spike during disasters and festivals — using emotional images and urgent UPI IDs. Verify NGOs on MCA, DARPAN, or official campaign pages.",
    whoIsTargeted: "Compassionate donors responding to social media and WhatsApp forwards.",
    redFlags: [
      "Personal UPI for disaster relief fund",
      "No registered NGO name or 80G receipt offered",
      "Pressure to donate within minutes",
      "Viral image without verifiable source",
    ],
    safeSteps: [
      "Donate through known NGOs' official websites",
      "Verify UPI VPA matches registered organisation name",
      "Ask for receipt and registration details",
      "Use platforms like GiveIndia for verified campaigns",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "hospital-bill": {
    about:
      "Hospital bill scams send fake dues notices or pre-surgery payment links when a family member is admitted. Verify directly with the hospital billing desk.",
    whoIsTargeted: "Families with patients in hospital — exploited during stressful moments.",
    redFlags: [
      "Urgent surgery payment link via WhatsApp",
      "Bill amount mismatch with hospital records",
      "Payment to individual UPI not hospital account",
      "Caller refuses to connect to hospital landline",
    ],
    safeSteps: [
      "Call hospital main number from their official website",
      "Pay only at hospital billing counter or official portal",
      "Ask ward staff to confirm any outstanding dues",
      "Do not share patient details with unknown callers",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  sextortion: {
    about:
      "Sextortion threats claim to have compromising video and demand UPI or bitcoin payment. Often bluff — do not pay. If minors are involved, report to police immediately.",
    whoIsTargeted: "Anyone who video-chatted with strangers or clicked suspicious links.",
    redFlags: [
      "Email or message with password you used elsewhere",
      "Threat to share video with contacts unless paid",
      "Short deadline to pay via UPI or crypto",
      "Linked to dating app or random video call",
    ],
    safeSteps: [
      "Do not pay — payment rarely stops harassment",
      "Do not click links in blackmail messages",
      "Report at cybercrime.gov.in; preserve evidence",
      "Change passwords; enable 2FA on all accounts",
    ],
    limits:
      "We analyze threat text only. For active threats involving minors or violence, contact local police immediately — do not wait.",
    reportNote: REPORT,
  },
  "fake-support": {
    about:
      "Fake customer support numbers appear in Google search results — leading to callers who ask for remote access or OTP. Always use the helpline on your product, card, or official website.",
    whoIsTargeted: "Anyone searching Google for bank, wallet, or tech support numbers.",
    redFlags: [
      "Support number found only via search ad, not official site",
      "Agent asks for OTP or remote access",
      "Refund offered without you initiating contact",
      "Support via personal WhatsApp number",
    ],
    safeSteps: [
      "Use helpline printed on bank card or product box",
      "Navigate to official website yourself — do not use search ads",
      "Never grant remote access for support",
      "Report fake numbers to the brand and Google",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "sim-swap": {
    about:
      "SIM swap fraud moves your mobile number to a scammer's SIM — intercepting OTPs for banking. Warning signs include sudden loss of network on your phone.",
    whoIsTargeted: "High-value bank account holders and anyone receiving unexpected network loss SMS.",
    redFlags: [
      "No network suddenly while phone shows full battery",
      "SMS about SIM upgrade you did not request",
      "Bank OTP received when you did not transact",
      "Caller claiming telecom KYC on old number",
    ],
    safeSteps: [
      "Contact telecom provider immediately from another phone",
      "Visit service centre with ID if network lost unexpectedly",
      "Enable email alerts for all bank transactions",
      "Register for Do-Not-Disturb and SIM change alerts if offered",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "credit-card": {
    about:
      "Credit card scams include fake activation calls, limit increase offers, and phishing for CVV and OTP. Banks never ask for full card details and OTP together on a call.",
    whoIsTargeted: "Credit card holders, especially new card recipients.",
    redFlags: [
      "Call asking for CVV to activate card",
      "Limit increase requiring OTP over phone",
      "Link to verify card for reward points",
      "Annual fee waiver in exchange for card details",
    ],
    safeSteps: [
      "Activate card through official app or IVR you dial yourself",
      "Never share CVV, expiry, or OTP together with anyone",
      "Block card instantly via app if details may be compromised",
      "Check statement for unauthorised transactions daily",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "amazon-order": {
    about:
      "Fake Amazon order confirmation or delivery failure SMS lead to phishing pages stealing login and payment details. Check orders only in the official Amazon app.",
    whoIsTargeted: "Amazon.in shoppers — messages often reference plausible order amounts.",
    redFlags: [
      "Order you did not place with link to cancel",
      "Delivery fee to personal UPI for Amazon order",
      "SMS from non-Amazon sender ID with amazon in URL",
      "Request to confirm address via external link",
    ],
    safeSteps: [
      "Open Amazon app → Your Orders to verify",
      "Never pay redelivery fee via SMS link",
      "Enable two-step verification on Amazon account",
      "Report phishing SMS to Amazon and cybercrime.gov.in",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "rental-property": {
    about:
      "Rental scams list attractive flats at low rent — ask for advance token via UPI before showing property. Scammers use stolen photos from real listings.",
    whoIsTargeted: "Tenants searching on Facebook, OLX, and NoBroker-style platforms.",
    redFlags: [
      "Token advance before physical property visit",
      "Owner abroad — keys via courier after payment",
      "Rent far below market for the area",
      "Refusal to video call or meet at property",
    ],
    safeSteps: [
      "Visit property in person before any payment",
      "Verify ownership documents at sub-registrar if possible",
      "Never pay large advance to unseen landlords",
      "Use reputed platforms with verified listings",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "crypto-wallet": {
    about:
      "Crypto scams include fake wallet apps, doubling schemes, and pig-butchering on dating apps. RBI has cautioned on virtual digital assets — treat unsolicited crypto pitches as high risk.",
    whoIsTargeted: "Investors seeking quick returns and users of Telegram crypto groups.",
    redFlags: [
      "Guaranteed doubling of Bitcoin or USDT",
      "Wallet connect link from unknown DApp",
      "Investment only via unknown exchange app",
      "Withdrawal blocked until tax paid in crypto",
    ],
    safeSteps: [
      "Use only well-known exchanges with regulatory clarity",
      "Never share seed phrase or private keys",
      "Reject wallet connect requests from strangers",
      "Treat crypto investment as high-risk — no guaranteed returns",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "part-time-task": {
    about:
      "Part-time task scams start with small paid tasks (likes, ratings) then require deposits for higher payouts — classic pyramid pattern targeting students and homemakers.",
    whoIsTargeted: "Students, homemakers, and anyone seeking flexible online income.",
    redFlags: [
      "Deposit required to unlock higher-paying tasks",
      "Commission only after recruiting others",
      "Tasks on unknown apps outside Play Store",
      "Initial small payouts to build trust then large deposit demand",
    ],
    safeSteps: [
      "Never deposit money to earn money",
      "Leave groups promising daily task income with deposits",
      "Report app and UPI ID at cybercrime.gov.in",
      "Seek part-time work through verified job portals",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  scholarship: {
    about:
      "Fake scholarship notices demand processing fees or Aadhaar details for grants you never applied for. Verify through school, university, or government education portals.",
    whoIsTargeted: "Students and parents during admission and scholarship seasons.",
    redFlags: [
      "Scholarship you never applied for",
      "Processing fee via UPI to receive grant",
      "Full Aadhaar and bank details via Google Form",
      "Deadline pressure within 24 hours",
    ],
    safeSteps: [
      "Confirm with school or university office",
      "Check government scholarship portals directly",
      "Never pay fee to receive a scholarship",
      "Protect Aadhaar — share last 4 digits only when legally required",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "visa-passport": {
    about:
      "Visa and passport scams offer guaranteed approval, expedited slots, or fake embassy fees via agents on WhatsApp. Apply only through passportindia.gov.in or official embassy channels.",
    whoIsTargeted: "International travellers, students, and job seekers going abroad.",
    redFlags: [
      "Guaranteed visa approval for a fee",
      "Agent with no registered travel agency license",
      "Payment to personal UPI for government visa fee",
      "Fake appointment link for passport slot booking",
    ],
    safeSteps: [
      "Book passport appointments only at passportindia.gov.in",
      "Pay embassy fees only on official embassy website",
      "Use registered travel agents you verify on MCA",
      "Never share passport scan with unknown agents",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "voice-note": {
    about:
      "Voice note scams use urgent audio in Hindi or regional languages — sometimes AI-cloned voices of family or officials. Transcribe what was said and check the script here.",
    whoIsTargeted: "WhatsApp users who receive audio instead of text — harder to forward for a second opinion.",
    redFlags: [
      "Urgent money request in voice note from new number",
      "Voice claiming to be bank manager or police",
      "Instruction not to tell anyone in the audio",
      "AI voice that sounds like a relative but wrong number",
    ],
    safeSteps: [
      "Transcribe key points and paste here for check",
      "Call the person on their known number to verify",
      "Do not act on audio alone — verify in writing if possible",
      "Be aware voice cloning exists — trust callback verification",
    ],
    limits:
      "We analyze transcribed text, not audio files. Voice cloning detection is not available through this tool.",
    reportNote: REPORT,
  },
  "fake-app": {
    about:
      "Malicious APK links mimic Paytm, PhonePe, or bank apps — stealing SMS, OTP, and credentials. Install financial apps only from Google Play or Apple App Store.",
    whoIsTargeted: "Android users sideloading apps from links in SMS or WhatsApp.",
    redFlags: [
      "APK download link instead of Play Store",
      "App not available on official store yet",
      "Excessive permissions (SMS, contacts, accessibility)",
      "Misspelled app name or wrong developer name",
    ],
    safeSteps: [
      "Install only from Google Play or App Store",
      "Uninstall sideloaded banking apps immediately",
      "Change banking passwords from a clean device",
      "Run Google Play Protect scan",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "irctc-ticket": {
    about:
      "IRCTC scams include fake Tatkal agents, refund links after cancellation, and phishing at irctc-refund.in style domains. Book only at irctc.co.in or the official app.",
    whoIsTargeted: "Train travellers during peak season and Tatkal booking windows.",
    redFlags: [
      "Agent guaranteeing confirmed berth for fee",
      "Refund link after PNR cancellation SMS",
      "Login page URL not exactly irctc.co.in",
      "UPI payment to agent instead of IRCTC gateway",
    ],
    safeSteps: [
      "Book only on irctc.co.in or official IRCTC app",
      "Refunds go to original payment method automatically",
      "Never share IRCTC password or OTP with agents",
      "Use authorised IRCTC agents listed on official site only",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "olx-buyer": {
    about:
      "OLX and marketplace buyer scams send fake payment screenshots or overpayment refund traps — common when selling phones, bikes, or furniture locally.",
    whoIsTargeted: "Individual sellers on OLX, Quikr, Facebook Marketplace.",
    redFlags: [
      "Buyer sends extra money by mistake — refund via UPI",
      "Courier pickup fee before buyer payment clears",
      "Payment screenshot without matching bank credit",
      "Buyer refuses phone call or in-person meeting",
    ],
    safeSteps: [
      "Confirm payment in your bank app — not buyer screenshot",
      "Never refund overpayment to a buyer",
      "Meet in public place for cash or verified UPI on spot",
      "Wait for settlement before handing over goods",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "subscription-renewal": {
    about:
      "Fake Netflix, Hotstar, antivirus, and app renewal emails threaten account suspension unless you pay via a link. Manage subscriptions inside the official app only.",
    whoIsTargeted: "OTT subscribers and anyone with auto-renewal services.",
    redFlags: [
      "Account suspended — renew at non-official domain",
      "Annual fee far below official pricing",
      "Renewal link via SMS not app notification",
      "Request for card details on external page",
    ],
    safeSteps: [
      "Open Netflix, Hotstar, etc. app to check subscription",
      "Update payment method only inside official app",
      "Delete suspicious renewal emails without clicking",
      "Enable app store subscription management",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "traffic-challan": {
    about:
      "Fake e-challan SMS claim unpaid traffic fines with payment links. Verify challans on Parivahan or your state transport department portal before paying.",
    whoIsTargeted: "Vehicle owners — messages reference plausible fine amounts.",
    redFlags: [
      "Challan link domain not .gov.in or official state portal",
      "Immediate licence suspension threat",
      "Fine payment to personal UPI ID",
      "Challan for vehicle you did not drive on that date",
    ],
    safeSteps: [
      "Check challan at echallan.parivahan.gov.in",
      "Pay only through official Parivahan or state portal",
      "Ignore SMS links — type portal URL yourself",
      "Dispute incorrect challan through official process",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "demat-trading": {
    about:
      "Demat and stock tip scams use fake SEBI registration, Telegram pump groups, and account freeze threats. Verify intermediaries on sebi.gov.in before investing.",
    whoIsTargeted: "Retail stock market participants and new demat account holders.",
    redFlags: [
      "Guaranteed stock tips with 300% returns",
      "Demat account frozen — verify via link",
      "SEBI registration number that fails sebi.gov.in lookup",
      "Pressure to buy penny stocks in Telegram group",
    ],
    safeSteps: [
      "Verify broker on SEBI registered intermediaries list",
      "Never pay to unfreeze demat account via UPI",
      "Ignore unsolicited stock tips on social media",
      "Report pump-and-dump groups to SEBI scores portal",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "upi-collect": {
    about:
      "UPI collect requests pull money from your account when approved — scammers send unexpected collects disguised as refunds or verifications. Even ₹1 approval can confirm your account is active.",
    whoIsTargeted: "All UPI users — collects appear in GPay, PhonePe, Paytm without you initiating payment.",
    redFlags: [
      "Collect request from unknown VPA",
      "Collect labelled refund or cashback",
      "₹1 verification collect from stranger",
      "Collect amount much larger than expected transaction",
    ],
    safeSteps: [
      "Decline all unexpected collect requests",
      "Never approve collect to receive a refund",
      "Verify payee name carefully before any approval",
      "If approved by mistake, call bank fraud line immediately",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "friend-emergency": {
    about:
      "Friend-in-emergency scams use hijacked WhatsApp accounts or new numbers claiming to be family in urgent need of money. Always call the person on their old known number.",
    whoIsTargeted: "Parents, grandparents, and close friends — emotional urgency bypasses caution.",
    redFlags: [
      "New number claiming to be son, daughter, or close friend",
      "Urgent money request — do not tell others",
      "Story about lost phone, accident, or arrest",
      "Refusal to voice or video call",
    ],
    safeSteps: [
      "Call their regular number before sending money",
      "Ask a question only the real person would know",
      "Contact other family members to verify story",
      "Send nothing until verified — scammers exploit shame and urgency",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "flipkart-delivery": {
    about:
      "Fake Flipkart, Myntra, and delivery SMS claim failed delivery or COD confirmation fees. Track and manage orders only inside the official shopping app.",
    whoIsTargeted: "Online shoppers during sale events with many pending orders.",
    redFlags: [
      "Redelivery fee via link after failed delivery SMS",
      "Confirm address at flipkart-delivery.in style domain",
      "COD OTP shared with fake delivery agent",
      "Call asking for UPI before showing ID",
    ],
    safeSteps: [
      "Track order in Flipkart/Myntra app only",
      "Delivery agents do not ask for UPI redelivery fees via SMS",
      "Verify delivery agent ID in app when available",
      "Report fake delivery SMS to platform support",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "forex-trading": {
    about:
      "Forex and binary trading scams promise high returns via unregulated apps — often blocking withdrawals until a tax or fee is paid. Treat unsolicited forex pitches as high risk.",
    whoIsTargeted: "Investors seeking quick returns; heavy promotion on Instagram and YouTube.",
    redFlags: [
      "Guaranteed weekly profit on forex platform",
      "App not listed on regulated exchange",
      "Withdrawal fee or tax before releasing profits",
      "Account manager on Telegram with deposit targets",
    ],
    safeSteps: [
      "Verify RBI/SEBI guidance on forex trading for residents",
      "Never deposit more to unlock withdrawals",
      "Research platform reviews outside their own site",
      "Consult registered advisor before foreign exchange trading",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
  "rto-parcel": {
    about:
      "RTO (return-to-origin) scams claim your parcel was returned and demand re-shipping or handling fees. Verify tracking on the courier's official website with your tracking number.",
    whoIsTargeted: "Online shoppers with active shipments — especially international parcels.",
    redFlags: [
      "RTO fee to personal UPI to re-dispatch",
      "Tracking number not found on official courier site",
      "India Post fee via WhatsApp not official counter",
      "Customs clearance from unknown number",
    ],
    safeSteps: [
      "Check tracking on courier official website",
      "Contact seller through platform messaging",
      "Do not pay RTO fees to random UPI IDs",
      "File dispute on marketplace if goods never arrive",
    ],
    limits: LIMITS_BASE,
    reportNote: REPORT,
  },
};

export function getToolPageDetails(tool: ToolConfig): ToolPageDetails {
  const base = DETAILS[tool.slug];
  const relatedSlugs = relatedInCategory(tool);

  if (base) {
    return { ...base, relatedSlugs };
  }

  return {
    about: `${tool.headline} Use this free tool to paste suspicious content and get a rule-based risk assessment tuned for Indian scam patterns.`,
    whoIsTargeted: "Anyone in India who received suspicious content related to this scam type.",
    redFlags: tool.examples.map((e) => e.slice(0, 120)),
    safeSteps: tool.education,
    limits: LIMITS_BASE,
    reportNote: REPORT,
    relatedSlugs,
  };
}

export function getRelatedTools(slugs: string[]): ToolConfig[] {
  return slugs
    .map((slug) => TOOLS.find((t) => t.slug === slug))
    .filter((t): t is ToolConfig => t !== undefined);
}
