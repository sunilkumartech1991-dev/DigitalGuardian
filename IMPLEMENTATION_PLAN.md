# Digital Guardian — Detailed Implementation Plan

**Based on:** `Digital_Guardian_Product_Blueprint.md`  
**Date:** August 2026  
**Platforms:** Web (Free Safety Tools) · Android · iOS · Shared Backend  
**Market:** India-first  
**Core promise:** *Before you trust it, check it.*

**Companion docs (required before development):**
- [docs/PRD.md](./docs/PRD.md) — Screen specs, user stories, engine spec, acceptance criteria
- [docs/PHASE_READINESS.md](./docs/PHASE_READINESS.md) — Go/no-go gates per phase
- [docs/api/openapi.yaml](./docs/api/openapi.yaml) — API contract

> **Rule:** Do not start Phase N until Phase N-1 gate passes in `PHASE_READINESS.md`.

---

## Table of Contents

1. [Product Layers Overview](#1-product-layers-overview)
2. [Free Safety Tools — Complete Specification](#2-free-safety-tools--complete-specification)
3. [Safety Engine — What Powers Every Tool](#3-safety-engine--what-powers-every-tool)
4. [Phase 0 — Foundation (Weeks 1–4)](#phase-0--foundation-weeks-14)
5. [Phase 1 — Safety Engine + Web MVP (Weeks 5–8)](#phase-1--safety-engine--web-mvp-weeks-58)
6. [Phase 2 — Full Free Tools + Mobile Core (Weeks 9–14)](#phase-2--full-free-tools--mobile-core-weeks-914)
7. [Phase 3 — Family Protection (Weeks 15–18)](#phase-3--family-protection-weeks-1518)
8. [Phase 4 — PROTECT Layer (Weeks 19–24)](#phase-4--protect-layer-weeks-1924)
9. [Phase 5 — Monetization + Beta Launch (Weeks 25–28)](#phase-5--monetization--beta-launch-weeks-2528)
10. [Phase 6 — RECOVER + Scale (Months 7–9)](#phase-6--recover--scale-months-79)
11. [Cross-Cutting Requirements](#11-cross-cutting-requirements)
12. [Timeline Summary](#12-timeline-summary)

---

## 1. Product Layers Overview

Digital Guardian evolves in four layers. Each phase below maps to these layers.

| Layer | What it means | When it ships |
|-------|---------------|---------------|
| **CHECK** | User submits something; system returns risk assessment | Phase 1–2 (web + mobile) |
| **PROTECT** | Proactive warnings using permissions user explicitly grants | Phase 4 |
| **INTERVENE** | High-risk STOP screen, Scam Mode, alert trusted person | Phase 2–3 |
| **RECOVER** | Evidence, incident timeline, official reporting help | Phase 6 |

**V1 scam categories covered (all tools):**

1. Digital arrest / government impersonation  
2. UPI / payment scams  
3. WhatsApp / SMS scams  
4. Job / investment scams  
5. Remote-access scams  

---

## 2. Free Safety Tools — Complete Specification

The blueprint (Section 17) defines **9 free web tools** as the organic growth engine. These are **not** 9 separate AI systems. They are **9 purpose-built entry points** (SEO landing page + tailored UX + category hint) that all call the **same Safety Engine** with different `check_type` and `category_hint` parameters.

### 2.1 Tool Catalog

| # | Tool name | URL slug | User input | Engine route | Category hint | SEO target queries |
|---|-----------|----------|------------|--------------|---------------|-------------------|
| 1 | **Check Suspicious Message** | `/check/message` | Paste text | `message` | `general` | "is this SMS a scam", "suspicious message check" |
| 2 | **Check WhatsApp Message** | `/check/whatsapp` | Paste text or forward | `message` | `whatsapp_sms` | "is this WhatsApp message fake", "WhatsApp KYC scam" |
| 3 | **Check Phone Number** | `/check/phone` | Phone number (+91) | `phone` | — | "is this number a scam", "fraud call number check" |
| 4 | **Check URL / Link** | `/check/url` | Paste URL | `url` | — | "is this link safe", "suspicious link checker India" |
| 5 | **Check QR Code** | `/check/qr` | Upload QR image or scan (mobile web) | `qr` → decode → `url` or `message` | — | "QR code scam check", "UPI QR safe or not" |
| 6 | **Check Screenshot** | `/check/screenshot` | Upload image | `screenshot` → OCR → `message` | `general` | "check scam screenshot", "is this notice real" |
| 7 | **Check Government Notice** | `/check/government-notice` | Paste text or upload image | `message` or `screenshot` | `government_impersonation` | "digital arrest real?", "CBI video call scam", "RBI notice genuine" |
| 8 | **Check Investment Offer** | `/check/investment` | Paste text or upload image | `message` or `screenshot` | `investment` | "is this trading app scam", "guaranteed returns scam" |
| 9 | **Check Job Offer** | `/check/job` | Paste text or upload image | `message` or `screenshot` | `job` | "work from home scam", "fake job offer India" |

**Additional mobile-only entry (not a separate web tool in V1, added Phase 2 web):**

| # | Tool name | URL slug | User input | Engine route | Category hint |
|---|-----------|----------|------------|--------------|---------------|
| 10 | **Check Before Paying** | `/check/payment` | UPI ID / payee name / amount / context text | `payment` | `upi_payment` | "is this UPI request safe" |

### 2.2 What Each Tool Returns (Standard Result Card)

Every free tool returns the **same structured result format**:

```text
RISK LEVEL          🔴 Critical / 🟠 High / 🟡 Suspicious / 🟢 Low
Risk Score          0–100
Scam Category       e.g. Government impersonation, UPI fraud, Job scam
Detected Signals    ✓ Threat of arrest  ✓ Urgency  ✓ Payment request …
DO NOT              ❌ Transfer money  ❌ Share OTP  ❌ Share screen …
Recommended Actions 1. End the call  2. Contact someone you trust …
Reporting Help      Link to cybercrime.gov.in guidance (static + contextual)
Confidence Note     "We cannot confirm this is safe" when uncertain
```

**Shareable output (WhatsApp loop):**

- "I checked this with Digital Guardian — High Risk (92/100). Check yours: [link]"
- Recipient lands on same tool type with option to paste their own content
- CTA at bottom: *Want continuous protection? Get Digital Guardian for Android & iOS*

### 2.3 Free Tool Limits & Access Tiers

| Access mode | Checks allowed | History saved | Advanced AI | Account required |
|-------------|----------------|---------------|-------------|------------------|
| **Anonymous web** | 3 checks/day per IP | No | Rules + basic AI | No |
| **Free registered (web + app)** | 5 checks/month | Last 10 checks | Rules + basic AI | Yes |
| **Personal ₹49/mo** | Unlimited | Full history | Advanced AI | Yes |
| **Family ₹99/mo** | Unlimited (5 members) | Full + family alerts | Advanced AI | Yes |

Anonymous users see a soft gate after limit: *Create free account for 5 checks/month* or *Get unlimited with Personal plan*.

### 2.4 Free Tool UX Requirements (All 9 + Payment)

Each tool page must include:

1. **Hero:** Plain-language question (*"Is this message a scam?"*)
2. **Input area:** Tailored to input type (textarea, file upload, phone field)
3. **Example scams:** 2–3 India-specific examples (e.g. digital arrest, courier KYC)
4. **Check button:** Single primary CTA — *Check Now*
5. **Result card:** Standard format above
6. **Share button:** WhatsApp share with result summary + link
7. **Education block:** 3–4 bullets on this scam type
8. **App download CTA:** Android + iOS badges
9. **Feedback:** *Was this helpful?* / *Report incorrect result*
10. **Privacy note:** *We do not store OTPs, PINs, or passwords. Content is analyzed and minimized.*

### 2.5 SEO & Content Pages (Ship with Free Tools)

Each tool gets a dedicated **SEO landing page** plus **3–5 FAQ articles** targeting high-intent searches from blueprint Section 18:

| Content cluster | Example pages |
|-----------------|---------------|
| Digital arrest | "Is digital arrest real?", "CBI video call scam", "Police impersonation call" |
| UPI / payment | "Fake UPI request", "Refund scam SMS", "New beneficiary fraud" |
| WhatsApp / SMS | "Courier scam message", "Fake KYC SMS", "Account blocked WhatsApp" |
| Job / investment | "Work from home scam signs", "Fake trading platform India" |
| Remote access | "Screen sharing scam", "Fake customer support call" |

**Tech:** Next.js SSR/SSG, structured data (FAQ schema), Hindi + English pages for top 5 queries.

### 2.6 Free Tools — Phased Rollout

| Phase | Tools shipping | Notes |
|-------|----------------|-------|
| **Phase 1 (Week 8)** | #1 Message, #4 URL, #6 Screenshot (basic) | MVP web prototype; prove engine |
| **Phase 2 (Week 12)** | #2 WhatsApp, #3 Phone, #5 QR, #7 Government, #8 Investment, #9 Job, #10 Payment | All 9 blueprint tools + payment; SEO pages live |
| **Phase 3 (Week 16)** | Share improvements, Hindi pages, FAQ content | Organic growth push |
| **Phase 5 (Week 26)** | Freemium gates, subscription CTAs, referral links | Monetization on web |

### 2.7 Free Tools vs Mobile App — Feature Comparison

| Capability | Free web tools | Mobile app (free tier) | Mobile app (paid) |
|------------|----------------|------------------------|-------------------|
| Check message/URL/phone/screenshot/QR | ✅ | ✅ | ✅ |
| Category-specific tools (job, gov, etc.) | ✅ Dedicated pages | ✅ Same flows in app home | ✅ |
| Scam Mode (panic button) | ❌ (link to app) | ✅ | ✅ |
| Trusted contact alerts | ❌ | ❌ (Phase 3+) | ✅ Family plan |
| Caller protection | ❌ | ❌ (Phase 4) | ✅ |
| Check history | ❌ anonymous; 10 if registered | 10 checks | Unlimited |
| Share result to WhatsApp | ✅ | ✅ | ✅ |
| Offline / on-device pre-check | ❌ | Partial (Phase 4) | ✅ |

---

## 3. Safety Engine — What Powers Every Tool

Every free tool, mobile screen, and API call uses this pipeline. **LLM is never the sole decision maker.**

```text
INPUT (text | url | phone | image | qr | payment context)
        │
        ▼
┌───────────────────┐
│  NORMALIZATION    │  Language detect (EN/HI/Hinglish), URL extract,
│                   │  phone E.164, OCR text from image, QR decode
└─────────┬─────────┘
          ▼
┌───────────────────┐
│  RULE ENGINE      │  Weighted signals: impersonation, urgency,
│                   │  payment demand, OTP request, remote access,
│                   │  isolation, video-call coercion
└─────────┬─────────┘
          ├──────────────────────┐
          ▼                      ▼
┌───────────────────┐  ┌───────────────────┐
│ REPUTATION ENGINE │  │  AI ANALYSIS      │
│ Phone/domain DB   │  │  LLM (if rules     │
│ User reports      │  │  inconclusive)    │
└─────────┬─────────┘  └─────────┬─────────┘
          └──────────┬───────────┘
                     ▼
          ┌───────────────────┐
          │  RISK ENGINE      │  Score 0–100
          │  Category assign  │  Low / Suspicious / High / Critical
          └─────────┬─────────┘
                    ▼
          ┌───────────────────┐
          │  RESPONSE BUILDER │  Signals, DO NOT, actions, reporting
          └───────────────────┘
```

**Risk thresholds (initial, calibrated in Phase 1):**

| Score | Level | User-facing behavior |
|-------|-------|---------------------|
| 0–29 | Low | Monitor; show "No known risk" with caveat |
| 30–59 | Suspicious | Explain signals; suggest verification |
| 60–79 | High | Strong warning; DO NOT list |
| 80–100 | Critical | Intervention UI; suggest Scam Mode / alert family |

**Safety rule:** When uncertain → *"We cannot confirm this is safe. Please verify independently."* Never say *"100% safe."*

---

## Phase 0 — Foundation (Weeks 1–4)

### Goal
Validate the problem, define scope, create datasets, and set up engineering infrastructure. **No public product yet.**

### Duration
4 weeks

### Deliverables

| ID | Deliverable | Details | Owner |
|----|-------------|---------|-------|
| 0.1 | User research synthesis | 20–30 interviews (10 aged 50+, 10 adult children, 5 SMB, 5 scam victims) | Product |
| 0.2 | PRD v1 | Personas, user stories, acceptance criteria, screen list | Product |
| 0.3 | Scam taxonomy v1 | JSON schema: scam type, attack vector, org, language, threat pattern, reporting route | AI + Product |
| 0.4 | Evaluation dataset | 500 cases: 100 genuine, 100 obvious scam, 100 sophisticated, 100 borderline, 100 multilingual | AI |
| 0.5 | Monorepo scaffold | `backend/`, `android/`, `ios/`, `web/`, `datasets/`, `infra/` | Backend lead |
| 0.6 | AWS dev environment | VPC, RDS PostgreSQL, Redis, S3, API Gateway stub, Secrets Manager | Backend lead |
| 0.7 | CI/CD pipelines | Build + test on PR for .NET, Android, iOS, web | Backend lead |
| 0.8 | OpenAPI v0 draft | `POST /checks`, response schema, error codes | Backend |
| 0.9 | Figma wireframes | Home, 9 tool pages, result card, Scam Mode, onboarding | Design |
| 0.10 | Developer accounts | Apple Developer, Google Play Console, domain + SSL | Ops |

### Free Safety Tools in Phase 0
**None public.** Design only:

- Wireframes for all 9 tool pages + result card + share flow
- SEO keyword map and content outline per tool
- Copy deck for DO NOT / Recommended actions (EN + HI)

### Backend in Phase 0
- Repository structure, database schema design (users, checks, scam_intel, feedback)
- No production API yet

### Mobile in Phase 0
- Project initialization only (empty Compose + SwiftUI shells)
- Architecture decision doc (MVVM, module boundaries)

### AI / Safety Engine in Phase 0
- Scam taxonomy populated with ≥50 seed cases (digital arrest, UPI, courier, job)
- Eval dataset collection started (target 500 by end of Phase 1)
- Rule weights document (initial hypotheses)

### Exit Criteria
- [ ] PRD approved by stakeholders
- [ ] 500-case dataset ≥80% complete
- [ ] OpenAPI v0 reviewed
- [ ] Figma covers all 9 free tool pages
- [ ] Dev environment accessible to team
- [ ] Interviews synthesized into top 5 user pain points

### Dependencies
None — starting phase.

---

## Phase 1 — Safety Engine + Web MVP (Weeks 5–8)

### Goal
Build and validate the **Safety Engine**. Ship a **minimal web prototype** with 3 free tools to test detection quality before mobile investment.

### Duration
4 weeks (Weeks 5–8)

### Free Safety Tools Shipping

| Tool | Status | Scope |
|------|--------|-------|
| #1 Check Suspicious Message | ✅ **Ship** | Full result card, share, feedback |
| #4 Check URL / Link | ✅ **Ship** | Domain reputation + rule + AI |
| #6 Check Screenshot | ✅ **Ship** | Upload PNG/JPG, OCR, analyze text |
| #2 WhatsApp Message | ⏳ Design only | Same as #1; separate page in Phase 2 |
| #3 Phone Number | ⏳ Backend only | Reputation API built; UI in Phase 2 |
| #5 QR Code | ⏳ Phase 2 | — |
| #7 Government Notice | ⏳ Phase 2 | Category hint wired in engine |
| #8 Investment Offer | ⏳ Phase 2 | Category hint wired in engine |
| #9 Job Offer | ⏳ Phase 2 | Category hint wired in engine |
| #10 Payment Check | ⏳ Phase 2 | — |

**Web MVP also includes:**
- Landing page: *"Is this a scam?"* with links to 3 live tools
- Privacy policy + terms (required before public URL)
- Basic analytics (page views, checks, result distribution)

### Safety Engine Components

| Component | Week | Details |
|-----------|------|---------|
| Normalization service | 5 | Text cleanup, language detect, URL/phone extract |
| Rule engine v1 | 5–6 | ≥20 rules for India scams; weighted scoring |
| Reputation engine v1 | 6 | Domain blocklist, phone report DB (seed data) |
| AI orchestration v1 | 6–7 | Provider abstraction; call LLM only if rule score 30–70 |
| Risk engine v1 | 7 | Score aggregation, category mapping, response builder |
| OCR pipeline | 7 | S3 upload → async OCR (AWS Textract or equivalent) → text pipeline |
| Eval framework | 7–8 | Run 500 cases; FP/FN report dashboard |

### Backend APIs (Phase 1)

```text
POST   /api/v1/public/checks              # Anonymous; rate limited by IP
POST   /api/v1/checks                     # Authenticated
GET    /api/v1/checks/{id}                # Poll async screenshot results
POST   /api/v1/checks/{id}/feedback       # Thumbs up/down + optional comment
GET    /api/v1/health
```

**Check request body:**

```json
{
  "check_type": "message | url | screenshot | phone | qr | payment",
  "content": "string (text or URL)",
  "category_hint": "general | whatsapp_sms | government_impersonation | investment | job | upi_payment",
  "image_url": "optional, for screenshot/qr",
  "locale": "en | hi"
}
```

**Check response body:**

```json
{
  "id": "uuid",
  "status": "completed | processing",
  "risk_score": 92,
  "risk_level": "critical",
  "scam_category": "Government impersonation",
  "detected_signals": ["Threat of arrest", "Urgency", "Payment request"],
  "do_not": ["Transfer money", "Share OTP", "Share screen"],
  "recommended_actions": ["End the call", "Contact someone you trust"],
  "confidence_note": "string",
  "reporting_links": [{ "label": "Report on cybercrime.gov.in", "url": "..." }],
  "share_url": "https://digitalguardian.in/check/..."
}
```

### Web (Phase 1)

| Page | Path | Status |
|------|------|--------|
| Home / landing | `/` | ✅ |
| Check message | `/check/message` | ✅ |
| Check URL | `/check/url` | ✅ |
| Check screenshot | `/check/screenshot` | ✅ |
| Result (shared) | `/check/result/{id}` | ✅ |
| Privacy policy | `/privacy` | ✅ |

**Stack:** Next.js 14+, Tailwind, server-side API calls to .NET backend.

### Mobile (Phase 1)
**No mobile release.** API client code generation only (OpenAPI → Kotlin/Swift).

### AI Quality Targets (Exit Gates)

| Metric | Target |
|--------|--------|
| Obvious scam detection | ≥85% correct |
| Genuine message false positive | ≤10% |
| Borderline cases | Prefer "cannot confirm safe" over "safe" |
| Text/URL check latency (p95) | <5 seconds |
| Screenshot check latency (p95) | <15 seconds |

### Exit Criteria
- [ ] 3 free web tools live on staging → production
- [ ] Safety engine passes eval targets on 500-case dataset
- [ ] Anonymous rate limiting works (3/day/IP)
- [ ] Share-to-WhatsApp generates valid link
- [ ] Feedback collection storing to DB
- [ ] ≥50 real users test via friends/family (informal)

### Dependencies
Phase 0 complete (PRD, dataset, infra, OpenAPI).

---

## Phase 2 — Full Free Tools + Mobile Core (Weeks 9–14)

### Goal
Launch **all 9 free safety tools + payment check** on web with SEO. Ship **Android + iOS apps** with core CHECK workflow and Scam Mode.

### Duration
6 weeks (Weeks 9–14)

### Free Safety Tools — Full Launch

| # | Tool | Week | Specific additions |
|---|------|------|-------------------|
| 1 | Check Suspicious Message | Live | Hindi UI option |
| 2 | Check WhatsApp Message | **Week 10** | WhatsApp-formatting hints, forward instructions |
| 3 | Check Phone Number | **Week 10** | +91 validation, reputation badge, report count |
| 4 | Check URL | Live | Phishing path analysis, short-link expand |
| 5 | Check QR Code | **Week 11** | Upload QR image; decode → URL or UPI string check |
| 6 | Check Screenshot | Live | Improved OCR for Hindi text |
| 7 | Check Government Notice | **Week 11** | Preset examples: CBI, RBI, ED, police; document upload |
| 8 | Check Investment Offer | **Week 12** | Preset examples: trading app, crypto, guaranteed returns |
| 9 | Check Job Offer | **Week 12** | Preset examples: WFH, registration fee, Telegram job groups |
| 10 | Check Before Paying | **Week 12** | UPI ID + amount + context; new-recipient warning |

**SEO content (Weeks 11–14):**
- 15 FAQ/article pages (3 per scam category)
- Hindi versions of top 5 landing pages
- Structured FAQ schema on all tool pages

**Web engagement features:**
- Optional free account (phone OTP) → 5 checks/month + last 10 history
- Result share card optimized for WhatsApp preview (Open Graph tags)

### Mobile App — Android + iOS (Parallel)

#### Screens shipping both platforms

| Screen | Features |
|--------|----------|
| **Onboarding** | Value prop, privacy consent, optional phone login |
| **Home** | "Is this a scam?" + 6 check buttons + Scam Mode + recent alerts |
| **Check Message** | Paste, share from WhatsApp (Share Intent / Share Extension) |
| **Check URL** | Paste, validate, check |
| **Check Screenshot** | Camera + gallery, preview, upload |
| **Check Phone** | Number input, country code +91 default |
| **Check Payment** | Payee UPI ID, amount, optional context |
| **Result** | Risk score, signals, DO NOT, actions, share, feedback |
| **Scam Mode** | Full-screen STOP: DO NOT list, call trusted person, save evidence stub |
| **History** | Last 10 checks (free tier) |
| **Settings** | Privacy, delete account, language (EN/HI), notification prefs |

#### Android-specific (Weeks 9–14)

| Item | Details |
|------|---------|
| Share Intent receiver | Accept text/URL from WhatsApp, SMS, browser |
| ML Kit OCR preview | On-device text preview before cloud analysis |
| EncryptedSharedPreferences | Token storage |
| FCM registration | Token sent to backend (alerts in Phase 3) |
| Min SDK | 26 (Android 8.0) |

#### iOS-specific (Weeks 9–14)

| Item | Details |
|------|---------|
| Share Extension | Check from WhatsApp, Messages, Safari |
| Photos picker + camera | Screenshot flow |
| Keychain | Secure token storage |
| APNs registration | Token sent to backend |
| App Privacy labels | Accurate data collection disclosure |
| Min iOS | 16.0 |

### Backend (Phase 2)

| Service | Details |
|---------|---------|
| Auth service | Cognito/OTP; JWT; refresh tokens |
| Check service v2 | All check types including QR decode, payment |
| Quota service | 5 checks/month free tier; 3/day anonymous web |
| QR decoder | Extract URL/UPI string from QR image |
| Phone reputation v2 | Report aggregation, cache in Redis |
| Async jobs | SQS for OCR + LLM; poll via `GET /checks/{id}` |

**New endpoints:**

```text
POST   /api/v1/auth/register
POST   /api/v1/auth/login
POST   /api/v1/auth/otp/send
POST   /api/v1/auth/otp/verify
GET    /api/v1/checks                         # User history
DELETE /api/v1/users/me                       # Account + data deletion
POST   /api/v1/devices                        # Push token registration
```

### Safety Engine (Phase 2)

| Enhancement | Details |
|-------------|---------|
| Category-specific rule packs | Government, investment, job, UPI, WhatsApp, remote-access |
| Hindi/Hinglish rules | Romanized + Devanagari keyword lists |
| QR / UPI parsing | Detect UPI deep links, suspicious VPA patterns |
| Payment context rules | New recipient + urgency + caller-linked payment |
| Caching | URL/domain/phone results cached 24h in Redis |

### Free Tools ↔ Mobile Parity

Every check type available on web **must** be available in the app home screen. Category-specific web pages (job, government) map to the same API with `category_hint` pre-set in the app UI.

### Exit Criteria
- [ ] All 9 blueprint free tools + payment check live on production web
- [ ] 15 SEO content pages indexed
- [ ] Android internal test track build passes E2E
- [ ] iOS TestFlight build passes E2E
- [ ] Share from WhatsApp works on both platforms
- [ ] Scam Mode accessible in ≤2 taps from home
- [ ] Free tier quota enforced server-side
- [ ] Account deletion works (GDPR-style)

### Dependencies
Phase 1 safety engine validated; OpenAPI v1 stable.

---

## Phase 3 — Family Protection (Weeks 15–18)

### Goal
Enable the **family distribution loop**: adult child installs for parent, trusted contact receives high-risk alerts.

### Duration
4 weeks (Weeks 15–18)

### Free Safety Tools (Phase 3 enhancements)

| Enhancement | Details |
|-------------|---------|
| Share with family CTA | After high-risk result: *"Protect a family member — send them Digital Guardian"* |
| Hindi content expansion | All 9 tool pages + 10 FAQ articles in Hindi |
| Trusted-checker link | Registered user generates invite link for family member |
| Web Scam Mode stub | Static emergency page with DO NOT list + link to install app |

*Full Scam Mode remains app-only (needs trusted contact + push).*

### Mobile — Family Features (Android + iOS)

| Feature | Details |
|---------|---------|
| Trusted contact setup | Add name + phone; relationship (daughter, son, spouse, etc.) |
| Invite flow | SMS/deep link: *"I'm protecting you with Digital Guardian"* |
| Consent screen | Protected user must accept monitoring/alerts |
| High-risk alert | Push to trusted contact when protected user gets Critical (80+) |
| Alert content (privacy-safe) | *"Your parent may be in a high-risk scam interaction"* — no message content by default |
| Alert actions | Call user, view limited details (with protected user consent setting) |
| Family group | Up to 5 members (backend ready; subscription gate in Phase 5) |

### Backend (Phase 3)

```text
POST   /api/v1/family/contacts
DELETE /api/v1/family/contacts/{id}
POST   /api/v1/family/invites
POST   /api/v1/family/invites/{token}/accept
POST   /api/v1/alerts                         # Triggered by risk engine on Critical
GET    /api/v1/alerts
PATCH  /api/v1/alerts/{id}/acknowledge
```

| Service | Details |
|---------|---------|
| Alert service | Risk engine triggers on score ≥80; respects user consent |
| Notification service | FCM + APNs; templated messages EN/HI |
| Family service | Contacts, invites, groups, roles (protector vs protected) |

### Exit Criteria
- [ ] 10 pilot families complete full flow: install → add contact → trigger alert → receive push
- [ ] Alert payload contains no raw scam message content by default
- [ ] Hindi alert templates live
- [ ] Web family invite landing page works

### Dependencies
Phase 2 mobile apps in TestFlight/internal testing; push notifications registered.

---

## Phase 4 — PROTECT Layer (Weeks 19–24)

### Goal
Move from reactive CHECK to **proactive PROTECT** where platform policies allow. User must explicitly enable each capability.

### Duration
6 weeks (Weeks 19–24)

### Free Safety Tools (Phase 4 enhancements)

| Enhancement | Details |
|-------------|---------|
| Phone reputation lookup API | Web phone tool shows richer data (report count, first seen, scam types) |
| URL pre-check bookmarklet | Optional browser bookmarklet: *"Check with Digital Guardian"* |
| Public scam number feed | Anonymized trending scam numbers on `/threats` (SEO page) |
| Education hub | `/learn` — scam type guides linked from every result card |

### Mobile — PROTECT Features

| Feature | Android | iOS | User action required |
|---------|---------|-----|----------------------|
| **Caller reputation** | Call Screening API | Call Directory Extension | Enable in app + system settings |
| **Known scam number sync** | Blocklist sync daily | Call Directory update | Enable |
| **Protection Mode toggle** | Manual ON/OFF on home | Manual ON/OFF on home | User toggles |
| **On-device pre-check** | Rules JSON local | Rules JSON local | Automatic when Protection Mode ON |
| **Incoming call overlay** | Caller ID + risk badge | Limited lookup | Enable call features |
| **Notification warnings** | Only if policy-compliant | Very limited | Explicit opt-in |

**Explicitly NOT shipping:**
- Covert AccessibilityService monitoring
- Hidden call recording
- Reading notifications without consent
- Any feature that violates Google Play / App Store policies

### Backend (Phase 4)

| Service | Details |
|---------|---------|
| Reputation sync API | `GET /api/v1/reputation/phones`, `GET /api/v1/reputation/domains` |
| Blocklist CDN | Signed JSON bundle for mobile clients |
| Protection events | Log when user enables/disables Protection Mode |
| Signal ingestion | Anonymized user-reported scam numbers (opt-in consent) |

### Safety Engine (Phase 4)

| Enhancement | Details |
|-------------|---------|
| Real-time caller lookup | <200ms phone reputation from Redis |
| Conversation context | Combine caller ID + recent user check history |
| Rule pack updates | OTA push of rules JSON without app update |

### Exit Criteria
- [ ] Android caller screening live for beta users who opt in
- [ ] iOS Call Directory populated with ≥10K known scam numbers
- [ ] Protection Mode toggle works on both platforms
- [ ] Feature parity matrix published (in-app + web docs)
- [ ] Google Play + App Store policy review passed for call features

### Dependencies
Phase 3 complete; legal review of call screening; scam number seed database ≥10K entries.

---

## Phase 5 — Monetization + Beta Launch (Weeks 25–28)

### Goal
Launch **freemium subscriptions**, open **public beta** on Google Play + App Store, and connect free web tools to paid conversion.

### Duration
4 weeks (Weeks 25–28)

### Subscription Tiers (Enforced Server-Side)

| Tier | Price | Checks | Key features |
|------|-------|--------|--------------|
| **Free** | ₹0 | 5/month | Basic checks, education, reporting guidance |
| **Personal** | ₹49/mo (₹399/yr) | Unlimited | Advanced AI, full history, caller protection |
| **Family** | ₹99/mo (₹799/yr) | Unlimited ×5 | Trusted alerts, family group, parent protection |
| **Premium** | ₹199/mo | Unlimited | Future: doc monitoring, priority support (stub) |

### Free Safety Tools (Phase 5 — Monetization)

| Enhancement | Details |
|-------------|---------|
| Quota gate UI | After 3 anonymous or 5 free checks: upgrade prompt |
| Upgrade CTAs | Every result card footer: *"Get unlimited checks + family protection"* |
| Referral links | `?ref=check_result` tracking on app install |
| Web account sync | Web login same as app; shared quota + history |
| Premium check badge | Advanced AI label on Personal+ results |

### Mobile — Billing

| Platform | Implementation |
|----------|----------------|
| Android | Google Play Billing Library 6+; subscription products |
| iOS | StoreKit 2; subscription groups; restore purchases |
| Backend | Receipt validation, entitlement service, webhook handlers |

### Backend (Phase 5)

```text
GET    /api/v1/subscriptions/plans
POST   /api/v1/subscriptions/purchase          # Validate store receipt
GET    /api/v1/subscriptions/status
POST   /api/v1/subscriptions/cancel
GET    /api/v1/referrals/{code}
```

| Service | Details |
|---------|---------|
| Entitlement service | Maps store receipt → tier → feature flags |
| Quota service v2 | Free 5/mo; unlimited for paid; web + app shared |
| Analytics pipeline | Events → data warehouse (checks, conversions, alerts) |

### Beta Launch Checklist

| Item | Android | iOS | Web |
|------|---------|-----|-----|
| Store listing | ✅ | ✅ | N/A |
| Privacy policy | ✅ | ✅ | ✅ |
| Data safety / privacy labels | ✅ | ✅ | ✅ |
| Support email | ✅ | ✅ | ✅ |
| Crash reporting | Firebase Crashlytics | Xcode Organizer | Sentry |
| Beta target | 1,000–5,000 combined users | | |

### Exit Criteria
- [ ] Payment flows pass store review on both platforms
- [ ] Free → paid conversion tracking live
- [ ] 1,000+ beta users onboarded
- [ ] Support runbook + FAQ published
- [ ] Cost per check ≤ target (₹5/free user/month)

### Dependencies
Phase 4 complete; store developer accounts; pricing validated with ≥20 users in interviews.

---

## Phase 6 — RECOVER + Scale (Months 7–9)

### Goal
Help users **after** a scam attempt: evidence preservation, incident reports, official reporting guidance. Prepare B2B2C skeleton.

### Duration
3 months

### Free Safety Tools (Phase 6)

| Tool / Page | Details |
|-------------|---------|
| **Report a Scam** | `/report` — guided form → anonymized intel feed |
| **Recovery guide** | `/recover` — step-by-step: preserve evidence, bank, cybercrime portal |
| **Incident timeline (web)** | Registered users view/export incident PDF |
| **Scam alerts RSS/feed** | `/feed/trending-scams` for media/partners |

### Mobile — RECOVER Features

| Feature | Details |
|---------|---------|
| Evidence collection | Save screenshots, check results, timestamps to incident |
| Incident builder | Auto-build timeline from checks + Scam Mode activation |
| Reporting guide | In-app links: cybercrime.gov.in, 1930 (cyber helpline), bank fraud |
| Notify trusted person | Send incident summary (with consent) |
| Export incident | PDF/share for police complaint |

### Backend (Phase 6)

```text
POST   /api/v1/incidents
GET    /api/v1/incidents/{id}
POST   /api/v1/incidents/{id}/evidence
GET    /api/v1/incidents/{id}/export          # PDF
POST   /api/v1/intel/reports                  # Anonymized scam reports
```

### Advanced (Phase 6 — P2)

| Feature | Phase | Notes |
|---------|-------|-------|
| Voice/transcript analysis | P2 | User uploads transcript; same engine |
| Payment-risk workflow | P2 | Warn before UPI transfer (no blocking) |
| B2B2C partner API | P3 | Banks/telecom: bulk license, SSO |
| Deepfake risk analysis | P3 | Future research |

### Exit Criteria
- [ ] Incident export used by ≥50 beta users
- [ ] Recovery guide pages rank for "what to do if scammed India"
- [ ] B2B2C API spec published (no customers required yet)
- [ ] 10,000 protected users (combined web + app)

### Dependencies
Phase 5 beta stable; legal review of incident export content.

---

## 11. Cross-Cutting Requirements

### 11.1 Security (Every Phase)

| Requirement | Implementation |
|-------------|----------------|
| TLS 1.3 | All endpoints |
| Encryption at rest | RDS, S3, Redis |
| No sensitive collection | Never OTP, UPI PIN, passwords, card PIN |
| Rate limiting | IP + user + device |
| Audit logging | Checks, auth, admin, alerts |
| Secrets | AWS Secrets Manager only |
| Data deletion | `DELETE /users/me` cascades all PII |
| Retention | Default 90 days for check content; configurable |

### 11.2 Privacy (Every Phase)

- Explicit consent before family alerts or signal contribution
- Anonymous web checks: no PII stored; content hashed after analysis
- Privacy policy linked on every tool page and app screen
- Minimal data: analyze → score → discard raw content (configurable history for registered users)

### 11.3 Localization

| Phase | Languages |
|-------|-----------|
| Phase 1 | English |
| Phase 2 | English + Hindi (core UI + result templates) |
| Phase 3 | Hinglish support in engine |
| Phase 6 | Evaluate Tamil, Telugu based on user data |

### 11.4 Team

| Role | Phases active |
|------|---------------|
| Technical lead / backend | 0–6 |
| Android developer | 2–6 |
| iOS developer | 2–6 |
| AI/ML engineer | 0–6 |
| Frontend / web | 1–6 |
| UI/UX designer | 0–3, 5 |
| Product manager | 0–6 |
| Security review | 1, 2, 5 (part-time) |

### 11.5 Testing (Every Phase)

| Type | When |
|------|------|
| 500-case eval regression | Weekly from Phase 1 |
| API contract tests | Every PR |
| Mobile E2E | Phase 2+ |
| Security scan (OWASP MASVS) | Phase 5 pre-launch |
| Load test | Phase 2 (1K concurrent checks) |

### 11.6 Key Metrics

| Metric | Target (Month 6) |
|--------|------------------|
| Web checks/week | 5,000+ |
| App downloads | 1,000–5,000 |
| Free → paid conversion | 3–5% (validate) |
| False negative rate | <5% on obvious scams |
| Crash-free sessions | ≥99.5% |
| p95 check latency (text) | <5s |

---

## 12. Timeline Summary

```text
PHASE 0  Weeks 1–4    Foundation — research, PRD, dataset, infra, designs
PHASE 1  Weeks 5–8    Safety Engine + Web MVP (3 free tools)
PHASE 2  Weeks 9–14   ALL 9 free tools + payment + Android & iOS core apps
PHASE 3  Weeks 15–18  Family protection + trusted alerts
PHASE 4  Weeks 19–24  PROTECT layer (caller reputation, Protection Mode)
PHASE 5  Weeks 25–28  Subscriptions + public beta (Play Store + App Store)
PHASE 6  Months 7–9   RECOVER + incident reports + B2B2C prep
```

### Free Safety Tools Rollout at a Glance

```text
Week 8   → Message, URL, Screenshot (3 tools)
Week 10  → WhatsApp, Phone (5 tools)
Week 11  → QR, Government Notice (7 tools)
Week 12  → Investment, Job, Payment (10 tools — ALL COMPLETE)
Week 16  → Hindi + SEO content + family share CTAs
Week 26  → Freemium gates + subscription CTAs on web
Month 7  → Report a Scam, Recovery guide, trending feed
```

---

## Appendix A — OpenAPI Check Types Reference

| `check_type` | Used by tools | Input |
|--------------|---------------|-------|
| `message` | #1, #2, #7, #8, #9 | Text string |
| `url` | #4 | URL string |
| `screenshot` | #6, #7, #8, #9 | Image file |
| `phone` | #3 | E.164 phone |
| `qr` | #5 | QR image → decoded content |
| `payment` | #10 | UPI ID + amount + context |

## Appendix B — Scam Category Hints

| `category_hint` | Rule pack | Example triggers |
|-----------------|-----------|------------------|
| `general` | Base rules | Any scam |
| `whatsapp_sms` | Messaging | KYC, courier, account blocked |
| `government_impersonation` | Digital arrest | CBI, RBI, ED, police, arrest threat |
| `investment` | Investment | Guaranteed returns, trading app |
| `job` | Employment | WFH, registration fee, Telegram recruiter |
| `upi_payment` | Payment | New VPA, verify payment, refund |

---

*This plan defines all 9 blueprint free safety tools plus payment check, maps each to the shared Safety Engine, and specifies exactly what ships in every phase across web, Android, iOS, and backend.*
