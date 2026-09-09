const base = "http://localhost:5080/api/v1/public/checks";

const cases = [
  { tool: "message-scam", body: { checkType: "message", content: "Your account will be blocked in 24 hours. Click to verify immediately.", categoryHint: "general" } },
  { tool: "message-benign", body: { checkType: "message", content: "Your account statement for July is now available in your bank app.", categoryHint: "general" } },
  { tool: "whatsapp", body: { checkType: "message", content: "WhatsApp KYC update required - your account will be suspended.", categoryHint: "whatsapp_sms" } },
  { tool: "government", body: { checkType: "message", content: "This is CBI officer. You are under digital arrest. Pay fine via UPI.", categoryHint: "government_impersonation" } },
  { tool: "phone-pak", body: { checkType: "phone", content: "+923001234567", categoryHint: "general" } },
  { tool: "phone-india", body: { checkType: "phone", content: "+91 9876543210", categoryHint: "general" } },
  { tool: "url-scam", body: { checkType: "url", content: "https://rb1-verify-account.in", categoryHint: "general" } },
  { tool: "url-benign", body: { checkType: "url", content: "https://www.google.com", categoryHint: "general" } },
  { tool: "payment", body: { checkType: "payment", payment: { upiId: "verify@paytm", context: "Unknown VPA asking for verification payment" }, categoryHint: "upi_payment" } },
  { tool: "screenshot", body: { checkType: "message", content: "CBI digital arrest - pay Rs 50000 immediately via UPI", categoryHint: "general" } },
  { tool: "qr", body: { checkType: "url", content: "https://secure-upi-pay.net/fake", categoryHint: "general" } },
  { tool: "investment", body: { checkType: "message", content: "Guaranteed 20% monthly returns on crypto. Deposit now.", categoryHint: "investment" } },
  { tool: "job", body: { checkType: "message", content: "Pay Rs 5000 registration for WFH data entry job.", categoryHint: "job" } },
];

for (const c of cases) {
  const res = await fetch(base, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(c.body),
  });
  if (!res.ok) {
    console.log(`${c.tool}| ERROR ${res.status} ${await res.text()}`);
    continue;
  }
  const r = await res.json();
  console.log(
    `${c.tool}| score=${r.risk_score} level=${r.risk_level} cat=${r.scam_category} signals=[${r.detected_signals.join(", ")}] note=${r.confidence_note}`
  );
}
