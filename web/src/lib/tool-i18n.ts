import type { ToolConfig } from "@/lib/api";
import type { Locale } from "@/lib/i18n";

/** PRD core tools #1–#9 (Phase 3 gate 3-W3) */
export const CORE_TOOL_SLUGS = [
  "message",
  "whatsapp",
  "phone",
  "url",
  "qr",
  "screenshot",
  "government-notice",
  "investment",
  "job",
] as const;

export type CoreToolSlug = (typeof CORE_TOOL_SLUGS)[number];

type ToolI18nFields = Pick<ToolConfig, "title" | "headline" | "subhead" | "placeholder" | "badge" | "education">;

const HI: Record<CoreToolSlug, ToolI18nFields> = {
  message: {
    title: "मैसेज जाँच",
    headline: "क्या यह मैसेज स्कैम है?",
    subhead: "कोई भी SMS, ईमेल या टेक्स्ट पेस्ट करें — तुरंत जोखिम जाँच",
    placeholder: "पूरा मैसेज यहाँ पेस्ट करें…",
    education: [
      "स्कैमर्स जल्दबाजी कराते हैं ताकि आप सोच न सकें।",
      "बैंक कभी SMS या WhatsApp पर OTP या PIN नहीं माँगते।",
      "संदेह हो तो क्लिक या भुगतान से पहले जाँच लें।",
    ],
  },
  whatsapp: {
    title: "WhatsApp जाँच",
    headline: "क्या यह WhatsApp मैसेज नकली है?",
    subhead: "मैसेज को लंबा दबाकर कॉपी करें → यहाँ पेस्ट करें",
    placeholder: "WhatsApp मैसेज पेस्ट करें…",
    badge: "लोकप्रिय",
    education: [
      "स्कैम अक्सर अनजान अंतरराष्ट्रीय नंबर (+92, +234) से आते हैं।",
      "कई बार फॉरवर्ड किए गए चेन मैसेज संदिग्ध हो सकते हैं।",
      "ऐप सीधे खोलें — मैसेज के लिंक से नहीं।",
    ],
  },
  phone: {
    title: "फ़ोन नंबर",
    headline: "इस नंबर में चेतावनी के संकेत",
    subhead: "प्रीफ़िक्स और फ़ॉर्मेट जाँच — यह स्कैम है या नहीं, पुष्टि नहीं कर सकते",
    placeholder: "+91 98765 43210",
    education: [
      "कॉलर ID स्पूफ़ हो सकती है — बैंक जैसी दिख सकती है।",
      "हम प्रीफ़िक्स और फ़ॉर्मेट जाँचते हैं — पूरा रिपुटेशन नहीं।",
      "फ़ोन काटें और कार्ड/वेबसाइट पर मुद्रित आधिकारिक नंबर पर कॉल करें।",
    ],
  },
  url: {
    title: "लिंक जाँच",
    headline: "क्या यह लिंक स्कैम है?",
    subhead: "क्लिक करने से पहले संदिग्ध URL पेस्ट करें",
    placeholder: "https://suspicious-link.com",
    education: [
      "डोमेन की स्पेलिंग देखें — paytm vs pay-tm।",
      "मैसेज के लिंक पर पासवर्ड कभी न डालें।",
    ],
  },
  qr: {
    title: "QR कोड",
    headline: "QR गंतव्य में स्कैम पैटर्न",
    subhead: "QR से मिला URL या UPI स्ट्रिंग पेस्ट करें",
    placeholder: "QR से URL या UPI स्ट्रिंग पेस्ट करें…",
    education: [
      "UPI ऐप में भुगतान से पहले पाने वाले का नाम ज़रूर देखें।",
      "स्कैमर्स असली QR स्टिकर बदल देते हैं।",
    ],
  },
  screenshot: {
    title: "स्क्रीनशॉट",
    headline: "स्क्रीनशॉट जाँचें",
    subhead: "इमेज अपलोड करें या टेक्स्ट पेस्ट करें — OCR के बाद विश्लेषण",
    placeholder: "स्क्रीनशॉट में दिखा टेक्स्ट पेस्ट करें…",
    education: ["OCR के बाद विश्लेषण होता है। इमेज लंबे समय तक नहीं रखी जाती।"],
  },
  "government-notice": {
    title: "सरकारी नोटिस",
    headline: "क्या यह सरकारी नोटिस असली है?",
    subhead: "डिजिटल अरेस्ट, CBI, RBI, ED, पुलिस — कार्रवाई से पहले जाँचें",
    placeholder: "धमकी वाला मैसेज या कॉल में कही बात पेस्ट करें…",
    badge: "उच्च जोखिम",
    education: [
      "वास्तविक एजेंसी वीडियो कॉल से गिरफ़्तारी या UPI भुगतान नहीं माँगती — यह हमेशा धोखा है।",
      "सरकार तुरंत UPI भुगतान नहीं माँगती।",
      "कॉल काटें और किसी भरोसेमंद व्यक्ति से बात करें।",
    ],
  },
  investment: {
    title: "निवेश ऑफ़र",
    headline: "क्या यह निवेश स्कैम है?",
    subhead: "ट्रेडिंग ऐप, क्रिप्टो, गारंटीड रिटर्न — पहले जाँचें",
    placeholder: "निवेश ऑफ़र मैसेज पेस्ट करें…",
    education: [
      "कोई भी वैध निवेश निश्चित ऊँचा रिटर्न गारंटी नहीं देता।",
      "SEBI पंजीकरण आधिकारिक sebi.gov.in पर जाँचें।",
    ],
  },
  job: {
    title: "नौकरी ऑफ़र",
    headline: "क्या यह नौकरी ऑफ़र असली है?",
    subhead: "वर्क फ्रॉम होम, Telegram जॉब, रजिस्ट्रेशन फीस",
    placeholder: "नौकरी ऑफ़र मैसेज पेस्ट करें…",
    education: [
      "असली नियोक्ता अग्रिम रजिस्ट्रेशन फीस नहीं माँगते।",
      "केवल WhatsApp/Telegram पर मिली नौकरी पर सतर्क रहें।",
    ],
  },
};

export function localizeTool(tool: ToolConfig, locale: Locale): ToolConfig {
  if (locale !== "hi") return tool;
  const hi = HI[tool.slug as CoreToolSlug];
  if (!hi) return tool;
  return { ...tool, ...hi };
}

export function isCoreToolSlug(slug: string): slug is CoreToolSlug {
  return (CORE_TOOL_SLUGS as readonly string[]).includes(slug);
}
