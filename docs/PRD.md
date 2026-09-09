# Digital Guardian — Product Requirements Document (PRD)

**Version:** 1.0  
**Status:** Approved — Phase 0 complete  
**Date:** August 2026  
**Related docs:** `Digital_Guardian_Product_Blueprint.md` · `IMPLEMENTATION_PLAN.md` · `docs/PHASE_READINESS.md` · `docs/api/openapi.yaml`

---

## Table of Contents

1. [Overview](#1-overview)
2. [Personas & Problem Statement](#2-personas--problem-statement)
3. [Product Layers & Scope](#3-product-layers--scope)
4. [Free Safety Tools — Screen Specifications](#4-free-safety-tools--screen-specifications)
5. [Mobile App — Screen Specifications](#5-mobile-app--screen-specifications)
6. [User Journeys](#6-user-journeys)
7. [User Stories & Acceptance Criteria](#7-user-stories--acceptance-criteria)
8. [Safety Engine Specification](#8-safety-engine-specification)
9. [API Requirements](#9-api-requirements)
10. [Data Model](#10-data-model)
11. [Non-Functional Requirements](#11-non-functional-requirements)
12. [Subscription & Monetization](#12-subscription--monetization)
13. [Analytics Events](#13-analytics-events)
14. [MVP vs V2 Feature Matrix](#14-mvp-vs-v2-feature-matrix)
15. [Development Epics & Backlog](#15-development-epics--backlog)
16. [Phase Delivery Map](#16-phase-delivery-map)

---

## 1. Overview

### 1.1 Product Promise

> **Before you trust it, check it.**

Digital Guardian is an India-first digital safety platform. When someone receives a suspicious call, message, link, or payment request — especially under pressure — the product answers:

- Is this real?
- Why is it suspicious?
- What should I **NOT** do?
- What should I do next?
- Should I involve a trusted family member?

### 1.2 Platforms

| Platform | Role | Phase |
|----------|------|-------|
| **Web — Free Safety Tools** | Organic acquisition, SEO, WhatsApp sharing | Phase 1–2 |
| **Android app** | Continuous protection, Scam Mode, family alerts | Phase 2+ |
| **iOS app** | Same core as Android; platform-specific PROTECT | Phase 2+ |
| **Backend + Safety Engine** | Shared intelligence for all clients | Phase 1+ |

### 1.3 V1 Scam Categories

1. Digital arrest / government impersonation  
2. UPI / payment scams  
3. WhatsApp / SMS scams  
4. Job / investment scams  
5. Remote-access scams  

### 1.4 Success Criteria (Month 6)

| Metric | Target |
|--------|--------|
| Web checks/week | 5,000+ |
| App downloads (beta) | 1,000–5,000 |
| Obvious scam detection | ≥85% |
| False positive (genuine content) | ≤10% |
| Crash-free sessions | ≥99.5% |
| Pilot families with alerts working | ≥10 |

---

## 2. Personas & Problem Statement

### 2.1 Primary Persona — Adult Child (Buyer)

| Attribute | Detail |
|-----------|--------|
| Age | 25–45 |
| Location | Urban/semi-urban India |
| Behavior | Tech-comfortable; uses UPI, WhatsApp daily |
| Pain | Parents receive scam calls/messages; parent panics and may transfer money |
| Goal | Protect parents remotely; get alerted when parent is at risk |
| Quote | *"My mother almost sent ₹50,000 to someone claiming to be from CBI."* |

### 2.2 Primary Persona — Parent (User)

| Attribute | Detail |
|-----------|--------|
| Age | 50+ |
| Location | India |
| Behavior | Uses WhatsApp, UPI; trusts authority figures |
| Pain | Cannot distinguish fake govt/bank messages; pressured on video calls |
| Goal | Simple yes/no answer: *"Is this a scam?"* |
| Quote | *"They said I would be arrested if I told anyone. I didn't know what to do."* |

### 2.3 Secondary Persona — Self-Protector

| Attribute | Detail |
|-----------|--------|
| Age | 18–40 |
| Pain | Receives job/investment scams on Telegram/WhatsApp |
| Goal | Quick free check before acting |
| Acquisition | Google search → free web tool |

### 2.4 Top 5 Validated Pain Points (Phase 0 interviews, n=25)

See full synthesis: `docs/research/interview-synthesis.md`

1. **Panic under pressure** — users need instant yes/no, not articles  
2. **Authority trust** — seniors believe police/RBI/CBI impersonators  
3. **Remote family** — adult children can't physically intervene in time  
4. **WhatsApp-first attacks** — primary channel for KYC, courier, lottery scams  
5. **Shame & privacy** — users want private check before involving family  

### 2.5 Problem Statement

People do not lack information about scams. They lack **immediate, trustworthy guidance at the moment of pressure**. Digital Guardian provides a single action — **Check Something** — that returns a clear risk assessment and actionable steps, without requiring security expertise.

---

## 3. Product Layers & Scope

| Layer | Description | Phase |
|-------|-------------|-------|
| **CHECK** | User submits content; system returns risk assessment | 1–2 |
| **PROTECT** | Proactive warnings (caller ID, Protection Mode) | 4 |
| **INTERVENE** | Scam Mode, STOP screen, alert trusted person | 2–3 |
| **RECOVER** | Evidence, incident timeline, reporting help | 6 |

**Out of scope for MVP:** Universal call recording, UPI transaction blocking, covert monitoring, guaranteed safety claims.

---

## 4. Free Safety Tools — Screen Specifications

All 10 tools share components: **Header**, **Hero**, **Input**, **Examples**, **Check CTA**, **Result Card**, **Share**, **Education**, **App CTA**, **Privacy footer**.

### 4.1 Shared Components

#### 4.1.1 Result Card (all tools)

```text
┌─────────────────────────────────────────────┐
│  🔴 CRITICAL RISK                           │
│  Risk Score: 92/100                         │
│                                             │
│  Scam Type: Government impersonation        │
│                                             │
│  Detected:                                  │
│  ✓ Threat of arrest                         │
│  ✓ Urgency                                  │
│  ✓ Payment request                          │
│  ✓ Video-call coercion                      │
│                                             │
│  DO NOT:                                    │
│  ❌ Transfer money                          │
│  ❌ Share OTP                               │
│  ❌ Share your screen                       │
│  ❌ Install remote-access software          │
│                                             │
│  Recommended:                               │
│  1. End the call immediately                │
│  2. Contact someone you trust               │
│  3. Preserve evidence (screenshots)         │
│  4. Report at cybercrime.gov.in             │
│                                             │
│  ⚠ We cannot guarantee this is safe if      │
│    score is below Critical.                 │
│                                             │
│  [ Share on WhatsApp ]  [ Check Another ]   │
│  [ Was this helpful? 👍 👎 ]                │
└─────────────────────────────────────────────┘
```

**Behavior rules:**
- Risk level colors: Low=green, Suspicious=amber, High=orange, Critical=red
- Critical/High: DO NOT section always visible without scrolling
- Never display *"100% safe"* — use *"No known risk detected"* or *"We cannot confirm this is safe"*
- Share text template: `I checked this with Digital Guardian — {level} Risk ({score}/100). Check yours: {share_url}`

#### 4.1.2 Rate Limit Gate (anonymous)

Shown when 3/day exceeded:

```text
You've used your 3 free checks today.
[ Create free account — 5 checks/month ]  [ See plans ]
```

---

### 4.2 Tool #1 — Check Suspicious Message

**URL:** `/check/message`  
**API:** `check_type=message`, `category_hint=general`

| Section | Content |
|---------|---------|
| Hero H1 | Is this message a scam? |
| Subhead | Paste any SMS, email, or text message you received |
| Input | Textarea, min 10 chars, max 10,000 chars, placeholder: *Paste the full message here…* |
| Examples | Courier scam SMS; Fake bank KYC; Account blocked message |
| Education | What to look for in suspicious messages (urgency, unknown sender, payment links) |
| SEO title | Free SMS Scam Checker India \| Digital Guardian |

**Validation:** Reject empty; warn if <10 chars (*"Message too short to analyze accurately"*).

---

### 4.3 Tool #2 — Check WhatsApp Message

**URL:** `/check/whatsapp`  
**API:** `check_type=message`, `category_hint=whatsapp_sms`

| Section | Content |
|---------|---------|
| Hero H1 | Is this WhatsApp message fake? |
| Subhead | Paste the message or forward it here |
| Input | Textarea + helper: *Long-press message → Copy → Paste* |
| Examples | Fake KYC update; Account will be blocked; Courier customs fee |
| Education | WhatsApp-specific: unknown numbers, +92/+234 country codes, forwarded many times |

---

### 4.4 Tool #3 — Check Phone Number

**URL:** `/check/phone`  
**API:** `check_type=phone`

| Section | Content |
|---------|---------|
| Hero H1 | Is this phone number a scam? |
| Input | Phone field, +91 default, 10-digit validation |
| Result extras | Report count (if known), first reported date, associated scam types |
| Examples | Unknown international call; Spoofed bank number |
| Education | TRAI norms; do not call back unknown international numbers |

**Validation:** E.164 format; reject invalid Indian mobile (not starting 6–9).

---

### 4.5 Tool #4 — Check URL / Link

**URL:** `/check/url`  
**API:** `check_type=url`

| Section | Content |
|---------|---------|
| Hero H1 | Is this link safe? |
| Input | URL field; auto-prepend https:// if missing |
| Result extras | Domain age indicator; known phishing flag; redirect chain count |
| Examples | Bit.ly bank login; Fake RBI website; APK download link |
| Education | How to spot fake domains (paytm vs pay-tm) |

---

### 4.6 Tool #5 — Check QR Code

**URL:** `/check/qr`  
**API:** `check_type=qr` → decode → url or payment check

| Section | Content |
|---------|---------|
| Hero H1 | Is this QR code safe? |
| Input | File upload (PNG/JPG, max 5MB) OR camera on mobile web |
| Result extras | Decoded content shown (UPI string or URL); then full risk card |
| Examples | Fake UPI QR at shop; QR on parking scam sticker |
| Education | Always verify payee name in UPI app before paying |

---

### 4.7 Tool #6 — Check Screenshot

**URL:** `/check/screenshot`  
**API:** `check_type=screenshot`, `category_hint=general`

| Section | Content |
|---------|---------|
| Hero H1 | Check a screenshot for scams |
| Input | File upload PNG/JPG max 10MB; drag-and-drop |
| Loading | *Analyzing screenshot…* with progress (OCR → analysis) |
| Result extras | Extracted text preview (collapsible) |
| Examples | Fake notice screenshot; Chat screenshot with scammer |

**Privacy:** Show notice: *Screenshot is analyzed and deleted within 24 hours (anonymous) or per your settings (registered).*

---

### 4.8 Tool #7 — Check Government Notice

**URL:** `/check/government-notice`  
**API:** `check_type=message|screenshot`, `category_hint=government_impersonation`

| Section | Content |
|---------|---------|
| Hero H1 | Is this government notice real? |
| Subhead | Digital arrest, CBI, RBI, ED, Police — check before you act |
| Input | Tab: Paste text \| Upload image |
| Examples | CBI video call threat; RBI account freeze; ED investigation notice |
| Education | **Digital arrest is always a scam in India** — no agency conducts arrests via video call |
| SEO priority | Highest — target "digital arrest real?", "CBI video call scam" |

---

### 4.9 Tool #8 — Check Investment Offer

**URL:** `/check/investment`  
**API:** `check_type=message|screenshot`, `category_hint=investment`

| Section | Content |
|---------|---------|
| Hero H1 | Is this investment offer a scam? |
| Examples | Guaranteed 20% returns; Crypto trading group; Fake SEBI registration |
| Education | SEBI registration check link; no guaranteed returns in legitimate investments |

---

### 4.10 Tool #9 — Check Job Offer

**URL:** `/check/job`  
**API:** `check_type=message|screenshot`, `category_hint=job`

| Section | Content |
|---------|---------|
| Hero H1 | Is this job offer genuine? |
| Examples | WFH data entry with registration fee; Telegram recruiter; Task-based scam |
| Education | Legitimate jobs never ask for upfront payment |

---

### 4.11 Tool #10 — Check Before Paying

**URL:** `/check/payment`  
**API:** `check_type=payment`, `category_hint=upi_payment`

| Section | Content |
|---------|---------|
| Hero H1 | Is this payment safe? |
| Input | UPI ID (required), Amount (optional), Context textarea (optional) |
| Result extras | New-recipient warning; link to recent check history if logged in |
| Examples | Verify payment to unlock account; Refund processing fee; Unknown VPA |
| Education | Never pay to "verify" account; banks never ask for UPI payment over phone |

---

### 4.12 Web Home / Landing Page

**URL:** `/`

| Section | Content |
|---------|---------|
| Hero | Before you trust it, check it. |
| Primary CTA | Check a message now → `/check/message` |
| Tool grid | All 10 tools as cards with icons |
| Trust | *Trusted by X families* (after beta) |
| App CTAs | Android + iOS badges |
| SEO footer | Links to FAQ articles by category |

---

## 5. Mobile App — Screen Specifications

### 5.1 Home Screen

```text
┌───────────────────────────────┐
│ 🛡 Digital Guardian      [⚙] │
│                               │
│     YOU ARE PROTECTED         │
│     (or PROTECTION MODE ON)   │
│                               │
│   ┌─────────────────────┐     │
│   │  🔍 Check Something │     │
│   └─────────────────────┘     │
│                               │
│  📞 Call   💬 Message  🔗 Link│
│  📸 Photo  💰 Payment  📱 QR  │
│                               │
│  ┌─────────────────────┐     │
│  │ 🚨 I'M IN A SCAM    │     │
│  └─────────────────────┘     │
│                               │
│  👨‍👩‍👧 Family Protection        │
│  Recent Checks (3)            │
└───────────────────────────────┘
```

**Behavior:**
- Scam Mode button always visible (red, bottom or prominent)
- Recent checks: last 3 on home; full history in tab
- Protection Mode badge when enabled (Phase 4)

### 5.2 Check Flow Screens

Each check type mirrors web tool UX but optimized for mobile:
- **Message:** Paste + Share from WhatsApp (Share Intent / Share Extension)
- **URL:** Paste from clipboard auto-detect
- **Screenshot:** Camera or gallery
- **Phone:** Contact picker optional (Phase 4)
- **Payment:** UPI ID field + amount
- **QR:** Camera scan

### 5.3 Result Screen (Mobile)

Same content as web Result Card plus:
- **Alert Trusted Person** button (Phase 3; if contact configured)
- **Open Scam Mode** button (if Critical)
- Haptic feedback on Critical

### 5.4 Scam Mode Screen

Full-screen, high contrast, no navigation away without confirmation:

```text
┌───────────────────────────────┐
│          🚨 STOP              │
│                               │
│  You may be in a scam.        │
│  Take a breath. Do NOT:       │
│                               │
│  ❌ Transfer money            │
│  ❌ Share OTP                 │
│  ❌ Share screen              │
│  ❌ Install any app           │
│  ❌ Follow their instructions │
│                               │
│  [ 📞 CALL TRUSTED PERSON ]   │
│  [ 💾 SAVE EVIDENCE ]         │
│  [ 📋 GET REPORTING HELP ]    │
│                               │
│  [ I'm safe — exit ]          │
└───────────────────────────────┘
```

**Accessibility:** Large text (18sp+), voice-over labels, works offline for static content.

### 5.5 Onboarding (3 screens max)

1. *We help you check if something is a scam* — illustration  
2. *We never ask for OTP, PIN, or passwords* — privacy promise  
3. *Optional: Add phone number for history sync* — skip allowed  

### 5.6 Family Protection Screen (Phase 3)

- List trusted contacts with relationship label
- Add contact: name + phone + relationship
- Toggle: *Alert this person when I'm at high risk*
- Protected user consent flow for invited members

---

## 6. User Journeys

### 6.1 Journey A — Parent receives suspicious WhatsApp (Web)

```text
Parent receives courier scam WhatsApp
  → Google search "courier scam message India"
  → Lands on /check/whatsapp
  → Pastes message → Check Now
  → Result: HIGH RISK 78/100
  → Reads DO NOT list → Does not pay
  → Shares result link with son on WhatsApp
  → Son clicks → Son checks his own messages
  → CTA: Get Digital Guardian app → Son installs for parent
```

### 6.2 Journey B — Digital arrest call (Mobile Scam Mode)

```text
Parent on video call with fake "CBI officer"
  → Opens Digital Guardian → I'M IN A SCAM
  → Reads STOP instructions
  → Taps CALL TRUSTED PERSON → Calls daughter
  → Daughter receives alert (Phase 3)
  → Parent ends call, saves evidence
```

### 6.3 Journey C — Adult child sets up family protection

```text
Daughter installs app on parent's phone
  → Creates account → Adds self as trusted contact
  → Sends invite link to own phone (as protector)
  → Parent accepts consent
  → Later: parent checks message → Critical result
  → Daughter gets push: "Parent may be in high-risk scam"
  → Daughter calls parent
```

---

## 7. User Stories & Acceptance Criteria

### Epic E1 — Free Web Safety Tools

| ID | Story | Acceptance Criteria |
|----|-------|---------------------|
| E1-1 | As a visitor, I can check a message without an account | 3/day limit; result in <5s; share link works |
| E1-2 | As a visitor, I can check a URL | Domain reputation shown; phishing flags explained |
| E1-3 | As a visitor, I can upload a screenshot | OCR completes <15s p95; extracted text shown |
| E1-4 | As a visitor, I can check all 10 tool types | Each tool uses correct category_hint |
| E1-5 | As a visitor, I can share result on WhatsApp | OG preview renders; recipient can run own check |
| E1-6 | As a user, I can give feedback on result | Thumbs up/down stored; optional comment |

### Epic E2 — Safety Engine

| ID | Story | Acceptance Criteria |
|----|-------|---------------------|
| E2-1 | System detects digital arrest patterns | ≥90% on eval set for obvious digital arrest |
| E2-2 | System never returns "100% safe" on borderline | Manual review 50 cases — zero false safe |
| E2-3 | Rules run before LLM | ≥70% checks resolved without LLM call |
| E2-4 | Hindi/Hinglish content analyzed | Eval set 100 multilingual cases ≥80% accuracy |

### Epic E3 — Mobile App Core

| ID | Story | Acceptance Criteria |
|----|-------|---------------------|
| E3-1 | As a user, I can check from WhatsApp share | Share Intent/Extension works Android+iOS |
| E3-2 | As a user, I can activate Scam Mode in ≤2 taps | From home screen |
| E3-3 | As a user, I can view last 10 checks | Free tier history |
| E3-4 | As a user, I can delete my account | All PII removed within 72h |

### Epic E4 — Family Protection (Phase 3)

| ID | Story | Acceptance Criteria |
|----|-------|---------------------|
| E4-1 | As a protector, I add trusted contact | Invite sent; consent captured |
| E4-2 | As a protector, I receive alert on Critical check | Push within 60s; no raw message in payload |
| E4-3 | As a protected user, I control alert preferences | Can disable alerts in settings |

### Epic E5 — Subscriptions (Phase 5)

| ID | Story | Acceptance Criteria |
|----|-------|---------------------|
| E5-1 | As a free user, I'm limited to 5 checks/month | Enforced server-side web+app |
| E5-2 | As a Personal subscriber, I get unlimited checks | Receipt validated; quota removed |
| E5-3 | As a Family subscriber, I add up to 5 members | Group management works |

---

## 8. Safety Engine Specification

### 8.1 Pipeline (mandatory order)

1. **Normalization** — language detect, extract URLs/phones, OCR, QR decode  
2. **Rule Engine** — weighted signals, category-specific packs  
3. **Reputation Engine** — domain/phone lookup (parallel with rules)  
4. **AI Analysis** — only if aggregated rule score 30–70 OR category=borderline  
5. **Risk Engine** — final score 0–100, level assignment  
6. **Response Builder** — signals, DO NOT, actions, reporting links  

### 8.2 Rule Signal Weights (initial — calibrate in Phase 1)

| Signal | Weight | Example trigger |
|--------|--------|-----------------|
| Government impersonation | +25 | CBI, RBI, ED, police, TRAI |
| Threat of arrest/legal action | +20 | "warrant", "arrest", "case filed" |
| Urgency pressure | +15 | "within 2 hours", "immediate action" |
| Payment demand | +20 | UPI request, bank transfer, gift card |
| OTP/PIN request | +30 | "share OTP", "verification code" |
| Remote access request | +25 | AnyDesk, TeamViewer, "share screen" |
| Isolation instruction | +15 | "do not tell anyone", "keep call connected" |
| Video call coercion | +15 | "stay on video call" |
| Known bad domain/phone | +40 | Reputation DB hit |
| Impossible claim | +10 | "guaranteed 20% returns" |

**Score cap:** 100. **Multiple signals stack** unless duplicate category.

### 8.3 Risk Level Mapping

| Score | Level | UI treatment |
|-------|-------|--------------|
| 0–29 | low | Green; "No known risk" + verify independently |
| 30–59 | suspicious | Amber; explain signals |
| 60–79 | high | Orange; DO NOT list shown |
| 80–100 | critical | Red; Scam Mode CTA; trigger family alert (Phase 3) |

### 8.4 AI Orchestration Rules

| Condition | Action |
|-----------|--------|
| Rule score ≥80 | Skip LLM; use rules only |
| Rule score ≤25 AND no reputation hit | Skip LLM; return low with caveat |
| Rule score 30–70 | Call LLM with compact prompt + RAG context |
| LLM timeout (>8s) | Fall back to rule-only result + "Analysis incomplete" |
| LLM contradicts rules (rules Critical, LLM Low) | **Rules win** — never downgrade Critical |

### 8.5 LLM Prompt Template (outline)

```text
System: You are a digital safety analyst for India. Analyze for scam patterns.
Never say "100% safe". Prefer "cannot confirm safe" when uncertain.
Categories: government_impersonation, upi_payment, whatsapp_sms, investment, job, remote_access.

Context (RAG): {top_3_similar_cases}

Input: {normalized_text}
Rule signals already detected: {signals}

Respond JSON: { scam_category, additional_signals[], confidence, explanation_en, explanation_hi }
```

### 8.6 Response Builder — DO NOT List Logic

Always include if score ≥60:
- Transfer money  
- Share OTP  
- Share screen  
- Install remote-access software  

Add if detected:
- "Do not stay on video call" (video-call coercion)  
- "Do not click the link" (malicious URL)  

---

## 9. API Requirements

Full spec: `docs/api/openapi.yaml`

### Phase 1 endpoints

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| POST | `/public/checks` | No | Anonymous web check |
| GET | `/checks/{id}` | No | Poll result |
| POST | `/checks/{id}/feedback` | No | Feedback |

### Phase 2 additions

| Method | Path | Auth | Purpose |
|--------|------|------|---------|
| POST | `/auth/otp/send` | No | Send OTP |
| POST | `/auth/otp/verify` | No | Login |
| POST | `/checks` | Yes | Authenticated check |
| GET | `/checks` | Yes | History |
| DELETE | `/users/me` | Yes | Account deletion |
| POST | `/devices` | Yes | Push token |

### Phase 3 additions

| Method | Path | Purpose |
|--------|------|---------|
| POST | `/family/contacts` | Add trusted contact |
| POST | `/family/invites` | Send invite |
| POST | `/alerts` | Trigger/query alerts |

### Phase 5 additions

| Method | Path | Purpose |
|--------|------|---------|
| GET | `/subscriptions/plans` | List plans |
| POST | `/subscriptions/purchase` | Validate receipt |
| GET | `/subscriptions/status` | Current tier |

---

## 10. Data Model

### Core entities

```text
users
  id, phone, tier, created_at, deleted_at

checks
  id, user_id (nullable), check_type, category_hint,
  content_hash, risk_score, risk_level, scam_category,
  result_json, created_at, expires_at

check_feedback
  id, check_id, helpful, comment, created_at

scam_intel
  id, scam_type, attack_vector, org, language,
  patterns_json, reporting_route, source, verified_at

phone_reputation
  phone_e164, report_count, scam_types[], first_seen, last_seen

domain_reputation
  domain, risk_level, report_count, last_seen

family_contacts
  id, protector_user_id, protected_user_id, relationship, consent_at

alerts
  id, protected_user_id, contact_user_id, check_id, sent_at, acknowledged_at

subscriptions
  id, user_id, tier, store, receipt_id, expires_at
```

**Privacy rules:**
- Anonymous checks: store content hash only; raw content deleted after analysis (default 24h)
- Registered users: retain per privacy settings (default 90 days)
- Never store OTP, PIN, passwords

---

## 11. Non-Functional Requirements

| Category | Requirement |
|----------|-------------|
| Performance | p95 text/URL check <5s; screenshot <15s |
| Availability | 99.5% uptime (beta); 99.9% (GA) |
| Security | TLS 1.3; encryption at rest; OWASP MASVS |
| Privacy | GDPR-style deletion; minimal collection |
| Accessibility | WCAG 2.1 AA web; large text mobile for 50+ |
| Localization | EN + HI Phase 2; Hinglish engine Phase 3 |
| Scalability | 1K concurrent checks Phase 2; 10K Phase 5 |
| Cost | Free user AI cost ≤₹5/month |

---

## 12. Subscription & Monetization

### 12.1 Tiers

| Tier | Price | Checks | Features |
|------|-------|--------|----------|
| Free | ₹0 | 5/month | Basic checks, education, reporting links |
| Personal | ₹49/mo (₹399/yr) | Unlimited | Advanced AI, full history, caller protection |
| Family | ₹99/mo (₹799/yr) | Unlimited ×5 | Trusted alerts, family group |
| Premium | ₹199/mo | Unlimited | Future: doc monitoring, priority support |

### 12.2 Upgrade Triggers

- Web/app: quota exhausted modal  
- Result card footer: *Get unlimited checks*  
- After Critical result: *Protect your family — Family plan*  

### 12.3 Billing Flow

```text
User taps Upgrade
  → Native store sheet (Play / App Store)
  → Purchase completed
  → App sends receipt to POST /subscriptions/purchase
  → Backend validates with store API
  → Entitlement updated → unlimited checks
```

---

## 13. Analytics Events

| Event | Properties | Phase |
|-------|------------|-------|
| `page_view` | page, tool_type, locale | 1 |
| `check_started` | check_type, category_hint, source (web/android/ios) | 1 |
| `check_completed` | check_id, risk_level, risk_score, latency_ms | 1 |
| `check_shared` | check_id, channel (whatsapp) | 1 |
| `feedback_submitted` | check_id, helpful | 1 |
| `rate_limit_hit` | tier (anonymous) | 1 |
| `account_created` | method (otp) | 2 |
| `scam_mode_activated` | source | 2 |
| `trusted_contact_added` | relationship | 3 |
| `alert_sent` | alert_id | 3 |
| `subscription_started` | tier, store | 5 |
| `quota_exceeded` | tier | 5 |

**Privacy:** No raw message content in analytics. Use check_id references only.

---

## 14. MVP vs V2 Feature Matrix

| Feature | Web MVP (P1) | Web Full (P2) | Mobile V1 (P2) | P3 | P4 | P5 | P6 |
|---------|:------------:|:-------------:|:--------------:|:--:|:--:|:--:|:--:|
| Check message | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check URL | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check screenshot | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check WhatsApp | | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check phone | | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check QR | | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check gov notice | | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check investment | | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check job | | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Check payment | | ✅ | ✅ | ✅ | ✅ | ✅ | ✅ |
| Scam Mode | stub | stub | ✅ | ✅ | ✅ | ✅ | ✅ |
| Trusted contacts | | | | ✅ | ✅ | ✅ | ✅ |
| Family alerts | | | | ✅ | ✅ | ✅ | ✅ |
| Caller protection | | | | | ✅ | ✅ | ✅ |
| Protection Mode | | | | | ✅ | ✅ | ✅ |
| Subscriptions | | | | | | ✅ | ✅ |
| Incident export | | | | | | | ✅ |
| B2B2C API | | | | | | | ✅ |

---

## 15. Development Epics & Backlog

### Phase 0 Backlog (no production code)

| Epic | Stories | Points |
|------|---------|--------|
| E0-Research | Interviews, synthesis | 8 |
| E0-Design | Wireframes all tools + mobile | 13 |
| E0-Data | Taxonomy schema, 500 eval cases | 13 |
| E0-Infra | Monorepo, AWS dev, CI | 8 |
| E0-Legal | Privacy/terms drafts | 3 |

### Phase 1 Backlog

| Epic | Stories | Points |
|------|---------|--------|
| E1-SafetyEngine | Normalization, rules, reputation, AI, risk | 34 |
| E1-OCR | S3 upload, Textract, async poll | 8 |
| E1-WebMVP | 3 tool pages, result card, share | 21 |
| E1-Eval | Eval framework, report dashboard | 8 |

### Phase 2 Backlog

| Epic | Stories | Points |
|------|---------|--------|
| E2-WebFull | 7 remaining tools, SEO pages, Hindi | 21 |
| E2-Auth | OTP, JWT, quota service | 13 |
| E2-Android | Full app, Share Intent, Scam Mode | 34 |
| E2-iOS | Full app, Share Extension, Scam Mode | 34 |

### Phase 3 Backlog

| Epic | Stories | Points |
|------|---------|--------|
| E3-Family | Contacts, invites, consent, alerts | 21 |
| E3-Push | FCM + APNs, alert templates | 8 |

### Phase 4 Backlog

| Epic | Stories | Points |
|------|---------|--------|
| E4-AndroidCall | Call Screening, blocklist sync | 21 |
| E4-iOSCall | Call Directory Extension | 13 |
| E4-ProtectMode | Toggle, on-device rules | 8 |

### Phase 5 Backlog

| Epic | Stories | Points |
|------|---------|--------|
| E5-Billing | Play + StoreKit, entitlements | 21 |
| E5-Launch | Store listings, beta ops, support runbook | 13 |

### Phase 6 Backlog

| Epic | Stories | Points |
|------|---------|--------|
| E6-Recover | Incidents, evidence, PDF export | 21 |
| E6-Content | /recover, /report, trending feed | 8 |

---

## 16. Phase Delivery Map

**Rule:** Development on Phase N begins only after Phase N-1 gate passes (`docs/PHASE_READINESS.md`).

| Phase | Weeks | Ship | Gate doc section |
|-------|-------|------|------------------|
| 0 | 1–4 | PRD, designs, dataset, infra | Phase 0 Gate |
| 1 | 5–8 | Engine + 3 web tools | Phase 1 Gate |
| 2 | 9–14 | All 10 tools + Android + iOS | Phase 2 Gate |
| 3 | 15–18 | Family protection | Phase 3 Gate |
| 4 | 19–24 | PROTECT layer | Phase 4 Gate |
| 5 | 25–28 | Subscriptions + beta launch | Phase 5 Gate |
| 6 | 7–9 | RECOVER + scale | Phase 6 Gate |

---

## Document Approval

| Role | Name | Date | Signature |
|------|------|------|-----------|
| Product Owner | | | |
| Engineering Lead | | | |
| AI/ML Lead | | | |
| Design Lead | | | |

**Next step after PRD approval:** Complete Phase 0 gate checklist, then begin Phase 1 development.
