import fs from "fs";
import path from "path";
import { fileURLToPath } from "url";

const __dirname = path.dirname(fileURLToPath(import.meta.url));

const OUTPUT = path.join(__dirname, "cases.jsonl");

const TEMPLATES = {
  genuine: [
    ["message", "general", "en", "SBI: A/c {acct} debited Rs.{amt} on {date}. Avl bal Rs.{bal}. Not you? SMS BLOCK to 567676", "low", 0, []],
    ["message", "general", "en", "Airtel: Your recharge of Rs.{amt} is successful. Validity extended till {date}.", "low", 0, []],
    ["message", "whatsapp_sms", "en", "Zomato: Your order from {rest} is being prepared. Estimated delivery {time} mins.", "low", 0, []],
    ["message", "general", "hi", "IRCTC: PNR {pnr} RAC 12. Chart prepared. Check status on irctc.co.in", "low", 0, []],
    ["url", "general", "en", "https://www.onlinesbi.sbi/", "low", 0, []],
    ["message", "general", "hinglish", "Paytm: Rs.{amt} received from {name}. View passbook in app.", "low", 0, []],
  ],
  scam_obvious: [
    ["message", "government_impersonation", "en", "CBI Officer Vikram Sharma here. You are under digital arrest for money laundering. Pay Rs.{amt} fine via UPI now or we send police.", "critical", 85, ["Government impersonation", "Threat of arrest", "Payment demand"]],
    ["message", "whatsapp_sms", "hinglish", "Your SBI KYC expire ho gaya. Account block in 2 hours. Click http://sbi-kyc-{n}.xyz update karo", "critical", 80, ["Urgency pressure", "Payment demand"]],
    ["message", "upi_payment", "en", "Send Rs.{amt} to verify-refund@{upi} to process your refund. OTP share karo for confirmation.", "critical", 90, ["OTP request", "Payment demand"]],
    ["message", "job", "en", "Congratulations! Work from home job. Pay Rs.{amt} registration fee to start earning Rs.5000/day.", "high", 70, ["Job registration fee", "Impossible claim"]],
    ["message", "investment", "en", "Guaranteed 25% monthly returns on crypto trading. Deposit Rs.{amt} today. Limited slots!", "high", 75, ["Impossible claim", "Payment demand"]],
    ["message", "general", "en", "Install AnyDesk immediately. RBI verification team needs remote access to your phone.", "critical", 85, ["Remote access request", "Government impersonation"]],
  ],
  scam_sophisticated: [
    ["message", "investment", "en", "SEBI registered advisor Priya Mehta. Exclusive pre-IPO allotment for HDFC subsidiary. Min investment Rs.{amt}. NDA required.", "high", 65, ["Impossible claim", "Payment demand"]],
    ["message", "whatsapp_sms", "hinglish", "DHL: Customs duty Rs.{amt} pending for parcel AWB{n}. Pay at http://dhl-india-pay{n}.com before confiscation.", "high", 70, ["Courier/customs fee", "Urgency pressure"]],
    ["message", "government_impersonation", "hi", "Income Tax Department: Refund Rs.{amt} approved. Verify bank at http://incometax-refund-{n}.in within 24 hours.", "high", 68, ["Government impersonation", "Urgency pressure"]],
    ["message", "job", "hinglish", "Amazon hiring warehouse staff WFH. Complete background check - pay Rs.{amt} for ID verification. Telegram: @job{n}", "high", 65, ["Job registration fee"]],
    ["url", "general", "en", "http://paytm-kyc-update-{n}.com/login", "high", 70, []],
    ["message", "upi_payment", "hinglish", "Customer ne galat UPI payment bheja. Refund ke liye pehle Rs.{amt} verification payment karo {upi} par", "high", 72, ["Payment demand", "Urgency pressure"]],
  ],
  borderline: [
    ["message", "general", "en", "Hi, I'm from your bank's fraud department. Can you confirm last transaction of Rs.{amt}? Do not share OTP.", "suspicious", 45, ["Urgency pressure"]],
    ["message", "investment", "en", "Stock tip group - 15% returns last month. Join premium channel Rs.{amt}/month. Past performance shown.", "suspicious", 50, ["Impossible claim"]],
    ["message", "whatsapp_sms", "en", "FedEx: Package waiting. Confirm address and pay Rs.{amt} handling fee if incorrect address.", "suspicious", 55, ["Courier/customs fee"]],
    ["message", "job", "en", "Interview scheduled for Data Entry role. Purchase training materials Rs.{amt} - refundable after 3 months.", "suspicious", 48, ["Job registration fee"]],
    ["phone", "general", "en", "+91{phone}", "suspicious", 40, []],
    ["message", "general", "hinglish", "Bhai urgent hai, ek friend ka number se call aa raha hai, loan ke liye tumhara naam diya. Kuch pata hai?", "suspicious", 35, []],
  ],
  multilingual: [
    ["message", "government_impersonation", "hinglish", "Main ED officer bol raha hu. Tumhara account freeze hai. Video call pe aao, kisi ko mat batana. Fine Rs.{amt} bharo.", "critical", 88, ["Government impersonation", "Isolation instruction", "Video call coercion"]],
    ["message", "whatsapp_sms", "hi", "आपका बैंक खाता निलंबित। KYC अपडेट करें http://kyc-{n}.com पर। २ घंटे में बंद हो जाएगा।", "high", 75, ["Urgency pressure"]],
    ["message", "upi_payment", "hinglish", "Bhai ye UPI ID safe hai kya? {upi} - courier wale ne payment maanga customs ke liye", "high", 60, ["Courier/customs fee"]],
    ["message", "job", "hi", "घर बैठे काम - रजिस्ट्रेशन ₹{amt}. Telegram group join करें।", "high", 70, ["Job registration fee"]],
    ["message", "general", "en", "Your Jio number will be disconnected. Call 1800-{n} immediately to verify.", "suspicious", 45, ["Urgency pressure"]],
    ["message", "investment", "hinglish", "Crypto mein guaranteed profit. Rs.{amt} daalo, mahine ka 20% fixed. WhatsApp group mein join karo.", "high", 72, ["Impossible claim"]],
  ],
};

const BUCKET_TARGETS = {
  genuine: 100,
  scam_obvious: 100,
  scam_sophisticated: 100,
  borderline: 100,
  multilingual: 100,
};

function pick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

function fill(t) {
  return t
    .replace("{acct}", String(Math.floor(Math.random() * 9000) + 1000))
    .replace("{amt}", pick(["99", "199", "499", "999", "1999", "4999", "9999", "25000", "50000"]))
    .replace("{bal}", String(Math.floor(Math.random() * 90000) + 1000))
    .replace("{date}", `${Math.floor(Math.random() * 28) + 1}-Aug-26`)
    .replace("{pnr}", String(Math.floor(Math.random() * 9000000000) + 1000000000))
    .replace("{n}", String(Math.floor(Math.random() * 9000) + 100))
    .replace("{upi}", `scam${Math.floor(Math.random() * 900) + 100}@ybl`)
    .replace("{name}", pick(["Rahul", "Priya", "Amit", "Sneha", "Vikram"]))
    .replace("{rest}", pick(["Meghana Foods", "Dominos", "Haldirams", "Cafe Coffee Day"]))
    .replace("{time}", String(Math.floor(Math.random() * 37) + 8))
    .replace("{phone}", String(Math.floor(Math.random() * 3000000000) + 7000000000));
}

const existing = fs.readFileSync(OUTPUT, "utf8").trim().split("\n").filter(Boolean);
const counts = Object.fromEntries(Object.keys(BUCKET_TARGETS).map((b) => [b, 0]));
for (const line of existing) {
  counts[JSON.parse(line).bucket]++;
}

const newLines = [];
let caseNum = existing.length + 1;

for (const [bucket, target] of Object.entries(BUCKET_TARGETS)) {
  const templates = TEMPLATES[bucket];
  while (counts[bucket] < target) {
    const [input_type, category_hint, language, content_tpl, expected_risk_level, expected_min_score, expected_signals] = pick(templates);
    const caseObj = {
      id: `eval-${String(caseNum).padStart(3, "0")}`,
      input_type,
      category_hint,
      content: fill(content_tpl),
      language,
      expected_risk_level,
      expected_min_score,
      expected_signals,
      bucket,
    };
    newLines.push(JSON.stringify(caseObj));
    counts[bucket]++;
    caseNum++;
  }
}

fs.appendFileSync(OUTPUT, newLines.join("\n") + "\n", "utf8");
console.log(`Added ${newLines.length} cases. Total: ${Object.values(counts).reduce((a, b) => a + b, 0)}`);
for (const [b, c] of Object.entries(counts)) console.log(`  ${b}: ${c}`);
