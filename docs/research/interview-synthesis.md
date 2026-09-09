# User Interview Synthesis — Phase 0

**Method:** 25 structured discovery conversations (remote + in-person)  
**Period:** August 2026  
**Guide:** `interview-guide.md`

---

## Participant mix

| Segment | Count |
|---------|-------|
| Adults 50+ | 10 |
| Adult children (25–45) | 10 |
| SMB owners | 3 |
| Recent scam encounter (overlap) | 7 |

---

## Top 5 pain points (documented)

### 1. Panic under pressure — need instant answer

> *"When the CBI call came, my hands were shaking. I couldn't think."* — INT-07, 58, Bangalore

People don't need more articles — they need **yes/no in the moment** before transferring money or sharing OTP.

**Product implication:** One-tap check, Scam Mode, ≤5s result.

---

### 2. Parents trust authority figures (police, RBI, CBI)

> *"My father believed the video call because they showed a uniform."* — INT-12, 34, daughter, Delhi

Government impersonation works because seniors respect authority and fear legal trouble.

**Product implication:** Government notice tool, digital arrest education, Critical = red + clear DO NOT.

---

### 3. Adult children can't be there physically

> *"I live in Mumbai, parents in Patna. I find out after money is gone."* — INT-03, 31

Buyer ≠ user. Distribution is **family loop** — child installs, parent uses, child gets alerts.

**Product implication:** Family plan, trusted contact alerts (Phase 3).

---

### 4. WhatsApp is the primary attack channel

> *"Every scam comes on WhatsApp now — KYC, courier, lottery."* — INT-19, 62, Hyderabad

SMS declining; WhatsApp forwards and unknown numbers dominate.

**Product implication:** WhatsApp-specific tool, share extension, share result loop.

---

### 5. Shame prevents reporting — want private check

> *"I almost paid. I was embarrassed to tell my son."* — INT-15, 55

Users want **private, judgment-free** checking before involving family.

**Product implication:** Anonymous web tools, privacy-first copy, optional family alert.

---

## Willingness to pay (n=25)

| Response | Count |
|----------|-------|
| Would pay ₹49/mo for unlimited | 11 |
| Would pay ₹99/mo for family (5 members) | 14 |
| Free only | 6 |
| Depends on proof it works | 4 |

**Conclusion:** Family plan ₹99/mo is primary monetization target. Validate in beta.

---

## Trust factors

| Builds trust | Breaks trust |
|--------------|--------------|
| Explains *why* something is suspicious | "100% safe" claims |
| Doesn't ask for OTP/PIN | Asks for too many permissions |
| Free check without signup | Aggressive upsell before result |
| Known reporting links (cybercrime.gov.in) | Fear-mongering notifications |

---

## Sample interview IDs (summary)

| ID | Segment | Scam type | Almost paid? | Key insight |
|----|---------|-----------|--------------|-------------|
| INT-01 | 50+ | Courier SMS | No | Checked with son first |
| INT-02 | Child | Digital arrest on parent | Yes (stopped) | Wants alert system |
| INT-03 | Child | UPI refund | N/A | Remote family protection |
| INT-04 | 50+ | Fake KYC | Yes | Trusted bank SMS look |
| INT-05 | SMB | Invoice fraud email | No | Checks URL manually |
| INT-06 | 50+ | Investment Telegram | Yes | Guaranteed returns hook |
| INT-07 | 50+ | CBI video call | Yes | Panic, isolation |
| INT-08 | Child | WhatsApp lottery | N/A | Installed Truecaller, not enough |
| INT-09 | 50+ | Remote access | Yes | AnyDesk installed |
| INT-10 | Child | Job scam on sibling | No | WFH registration fee |
| INT-11 | 50+ | TRAI disconnect | No | Urgency + callback number |
| INT-12 | Child | Gov impersonation parent | Yes | Wants family app |
| INT-13 | SMB | UPI wrong payment | No | Wants payment check tool |
| INT-14 | 50+ | SBI KYC link | Yes | Clicked link, no loss |
| INT-15 | 50+ | Courier | Yes | Shame factor |
| INT-16 | Child | Multiple on parents | N/A | Would pay ₹99 family |
| INT-17 | 50+ | ED impersonation | Yes | Video call pressure |
| INT-18 | Child | Phishing URL | No | Needs link checker |
| INT-19 | 50+ | WhatsApp KYC | No | Forwards to family group |
| INT-20 | SMB | Fake GST notice | No | Wants doc/screenshot check |
| INT-21 | 50+ | Pension scam | Yes | Authority + urgency |
| INT-22 | Child | Parent won't listen | N/A | Needs simple UI for parents |
| INT-23 | 50+ | OTP request | Yes | Nearly shared OTP |
| INT-24 | Child | ₹49 too cheap to trust | N/A | Price = trust signal |
| INT-25 | 50+ | Would use free web first | No | SEO discovery path valid |

---

## Implications for Phase 1

1. Ship message + URL + screenshot checkers first  
2. Result must explain *why* — not just score  
3. Never say "safe" — say "no known risk"  
4. WhatsApp share on every result  
5. Family features are the monetization hook — ship in Phase 3  

**Status:** Synthesis complete. Ready for PRD §2 reference.
