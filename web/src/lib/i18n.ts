export type Locale = "en" | "hi";

export const LOCALE_STORAGE_KEY = "dg_locale";

export const HOME_COPY = {
  en: {
    badge: (n: number) => `Free for everyone in India · ${n} safety tools`,
    h1a: "Before you trust it,",
    h1b: "check it.",
    ctaMessage: "Check a message",
    ctaGov: "Digital arrest? Check here",
    ctaBrowse: (n: number) => `Browse all ${n} tools →`,
    ctaScamMode: "I'm in a scam — STOP",
    sub: "Suspicious message? Unknown caller? UPI request? Get a clear risk score, what not to do, and who to call — in seconds.",
  },
  hi: {
    badge: (n: number) => `भारत में सभी के लिए मुफ़्त · ${n} सुरक्षा टूल`,
    h1a: "भरोसा करने से पहले,",
    h1b: "जाँच लें।",
    ctaMessage: "मैसेज जाँचें",
    ctaGov: "डिजिटल अरेस्ट? यहाँ जाँचें",
    ctaBrowse: (n: number) => `सभी ${n} टूल देखें →`,
    ctaScamMode: "स्कैम में हूँ — रुकें",
    sub: "संदिग्ध मैसेज? अनजान कॉल? UPI रिक्वेस्ट? स्पष्ट जोखिम स्कोर, क्या न करें, और किसे कॉल करें — सेकंडों में।",
  },
} as const;

export const CONTACT_COPY = {
  en: { title: "Contact us", description: "Reach our team for support, feedback, and partnerships." },
  hi: {
    title: "संपर्क करें",
    description: "सहायता, फीडबैक और साझेदारी के लिए हमारी टीम से संपर्क करें।",
  },
} as const;

export const CHECK_MESSAGE_COPY = {
  en: {
    breadcrumb: "Check Message",
    submit: "Check now",
    pasteHint: "Paste the full message — Hindi, English, or Hinglish works.",
  },
  hi: {
    breadcrumb: "मैसेज जाँच",
    submit: "अभी जाँचें",
    pasteHint: "पूरा मैसेज पेस्ट करें — हिंदी, अंग्रेज़ी या हिंग्लिश चलेगा।",
  },
} as const;

export const FAQ_HEADING = {
  en: { title: "Frequently asked questions", sub: "Everything you need to know about free scam checking." },
  hi: { title: "अक्सर पूछे जाने वाले प्रश्न", sub: "मुफ़्त स्कैम जाँच के बारे में ज़रूरी जानकारी।" },
} as const;

export const RESULT_COPY = {
  en: { share: "Share result", back: "Check another" },
  hi: { share: "परिणाम साझा करें", back: "दूसरी जाँच करें" },
} as const;

export const SCAM_MODE_COPY = {
  en: {
    emergencyLabel: "Emergency — Scam Mode",
    stopTitle: "STOP",
    breathe: "You may be in a scam. Take a breath.",
    digitalArrestTitle: "Digital arrest is always a scam",
    digitalArrestBody:
      "No CBI, ED, RBI, or Police agency conducts arrests over video call or demands UPI payment. Hang up now.",
    remoteAccess:
      "Never install AnyDesk, TeamViewer, or QuickSupport if a caller asks — they use it to steal OTP and drain accounts.",
    doNotTitle: "Do NOT:",
    doNotItems: [
      "Transfer money",
      "Share OTP or PIN",
      "Share your screen",
      "Install AnyDesk / TeamViewer / QuickSupport",
      "Follow their instructions",
    ],
    getHelp: "Get reporting help",
    call1930: "Call Cyber Helpline 1930",
    reportOnline: "Report on cybercrime.gov.in",
    checkNowTitle: "Check while you wait",
    checkMessage: "Check this message now",
    checkGov: "Government notice check",
    exitSafe: "I'm safe — back to home",
    moneySentNote:
      "If money was sent, call your bank's fraud helpline immediately and report on cybercrime.gov.in.",
  },
  hi: {
    emergencyLabel: "आपातकाल — Scam Mode",
    stopTitle: "रुकें",
    breathe: "शायद आप स्कैम में हैं। एक गहरी साँस लें।",
    digitalArrestTitle: "डिजिटल अरेस्ट हमेशा स्कैम है",
    digitalArrestBody:
      "कोई भी CBI, ED, RBI या पुलिस वीडियो कॉल से गिरफ़्तार नहीं करती या UPI भुगतान नहीं माँगती। अभी कॉल काटें।",
    remoteAccess:
      "कॉलर AnyDesk, TeamViewer या QuickSupport माँगे तो कभी इंस्टॉल न करें — OTP चुराने के लिए इस्तेमाल होता है।",
    doNotTitle: "यह न करें:",
    doNotItems: [
      "पैसे ट्रांसफर करें",
      "OTP या PIN साझा करें",
      "स्क्रीन साझा करें",
      "AnyDesk / TeamViewer / QuickSupport इंस्टॉल करें",
      "उनके निर्देश मानें",
    ],
    getHelp: "रिपोर्टिंग सहायता",
    call1930: "साइबर हेल्पलाइन 1930 पर कॉल करें",
    reportOnline: "cybercrime.gov.in पर रिपोर्ट करें",
    checkNowTitle: "इंतज़ार में जाँच करें",
    checkMessage: "अभी यह मैसेज जाँचें",
    checkGov: "सरकारी नोटिस जाँच",
    exitSafe: "मैं सुरक्षित हूँ — होम पर जाएँ",
    moneySentNote:
      "अगर पैसे भेज दिए हैं, तुरंत बैंक की फ्रॉड हेल्पलाइन पर कॉल करें और cybercrime.gov.in पर रिपोर्ट करें।",
  },
} as const;

export const TOOL_UI_COPY = {
  en: { checkFree: "Check free", browseByCategory: "Browse by category", searchPlaceholder: "Search tools in this category…" },
  hi: { checkFree: "मुफ़्त जाँच", browseByCategory: "श्रेणी के अनुसार देखें", searchPlaceholder: "इस श्रेणी में टूल खोजें…" },
} as const;

export const TOOL_CATEGORY_I18N = {
  en: {
    messages: { label: "Messages & notices", shortLabel: "Messages", description: "SMS, WhatsApp, government, courier" },
    identity: { label: "Identity & access", shortLabel: "Identity", description: "OTP, bank calls, remote access" },
    links: { label: "Links & QR", shortLabel: "Links & QR", description: "URLs, QR codes, fake apps" },
    payments: { label: "Payments & bills", shortLabel: "Payments", description: "UPI, loans, tax, bills" },
    money_jobs: { label: "Money & jobs", shortLabel: "Money & jobs", description: "Investment, jobs, crypto" },
  },
  hi: {
    messages: { label: "मैसेज और नोटिस", shortLabel: "मैसेज", description: "SMS, WhatsApp, सरकारी, कूरियर" },
    identity: { label: "पहचान और एक्सेस", shortLabel: "पहचान", description: "OTP, बैंक कॉल, रिमोट एक्सेस" },
    links: { label: "लिंक और QR", shortLabel: "लिंक और QR", description: "URL, QR कोड, फर्जी ऐप" },
    payments: { label: "भुगतान और बिल", shortLabel: "भुगतान", description: "UPI, लोन, टैक्स, बिल" },
    money_jobs: { label: "पैसा और नौकरी", shortLabel: "पैसा और नौकरी", description: "निवेश, नौकरी, क्रिप्टो" },
  },
} as const;

export function getLocaleFromStorage(): Locale {
  if (typeof window === "undefined") return "en";
  const v = localStorage.getItem(LOCALE_STORAGE_KEY);
  return v === "hi" ? "hi" : "en";
}
