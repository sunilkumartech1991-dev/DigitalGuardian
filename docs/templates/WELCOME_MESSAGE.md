# Welcome message templates — Digital Guardian

Copy-paste templates for **support@digitalfraudsafe.in**. The contact form sends the **auto-reply (English)** automatically when SMTP is configured.

---

## 1. Contact form auto-reply (English) — sent automatically

**Subject:** `We received your message — Digital Guardian`

**Body:**

```text
Hello {Name},

Thank you for contacting Digital Guardian (digitalfraudsafe.in).

We have received your message and our team will review it shortly. We aim to reply within 2 business days.

While you wait:
• Run a free scam check at https://www.digitalfraudsafe.in
• If you lost money or shared an OTP, call Cyber Helpline 1930 or visit https://cybercrime.gov.in immediately — we cannot recover funds, but official channels can help.

We never ask for your OTP, UPI PIN, or passwords by email or phone. If someone claims to be us and asks for these, it is a scam.

— Digital Guardian Support
support@digitalfraudsafe.in
https://www.digitalfraudsafe.in

Digital Fraud Safety India Pvt. Ltd.
```

Implemented in code: `backend/src/DigitalGuardian.Infrastructure/Email/ContactEmailTemplates.cs`

---

## 2. Contact form auto-reply (Hindi) — manual / future

**Subject:** `Humne aapka sandesh prapt kiya — Digital Guardian`

**Body:**

```text
Namaste {Name},

Digital Guardian (digitalfraudsafe.in) se sampark karne ke liye dhanyavaad.

Humne aapka sandesh prapt kar liya hai. Hamari team jald ise dekhegi. Hum 2 karya divas ke andar jawab dene ka prayaas karte hain.

Tab tak:
• Muft scam check chalayein: https://www.digitalfraudsafe.in
• Agar paise gaye hain ya OTP share ho gaya hai, turant Cyber Helpline 1930 par call karein ya https://cybercrime.gov.in par report karein.

Hum kabhi bhi email ya phone par OTP, UPI PIN ya password nahi maangte. Aisa koi claim kare to yeh dhokha hai.

— Digital Guardian Support
support@digitalfraudsafe.in
```

---

## 3. Manual support reply (first response)

**Subject:** `Re: {original subject}`

**Body:**

```text
Hello {Name},

Thank you for writing to Digital Guardian.

{Your answer here}

If this was about a specific check on our website, please share the result link or approximate time you ran the check (we do not need your OTP or banking details).

Stay safe,
Digital Guardian Support
support@digitalfraudsafe.in
https://www.digitalfraudsafe.in
```

---

## 4. GoDaddy mailbox — optional vacation / canned response

In GoDaddy Email → **Settings** → **Automatic reply** (use only if needed):

**Subject:** `We received your email — Digital Guardian`

Use section **1** body above. Prefer the **automatic API auto-reply** on the contact form so website and email behave the same.

---

## 5. Website / social one-liner

```text
Welcome to Digital Guardian — free scam checks for India. Check messages, links, and UPI requests before you pay or share an OTP. https://www.digitalfraudsafe.in
```

---

## Configuration

| Setting | Location |
|---------|----------|
| Auto-reply on/off | `ContactEmail:SendWelcomeAutoReply` in appsettings / `CONTACT_SMTP_*` env |
| SMTP setup | [CONTACT_EMAIL_SETUP.md](../CONTACT_EMAIL_SETUP.md) |

Disable auto-reply:

```json
"ContactEmail": {
  "SendWelcomeAutoReply": false
}
```

---

## Test

After deploy, submit https://www.digitalfraudsafe.in/contact — you should receive:

1. **Inbox** `support@digitalfraudsafe.in` — full submission  
2. **Visitor email** — welcome auto-reply from `support@digitalfraudsafe.in`
