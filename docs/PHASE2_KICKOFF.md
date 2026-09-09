# Phase 2 Kickoff — Full Free Tools + Mobile Apps

**Prerequisite:** Phase 1 sign-off complete (see [`PHASE1_LOCAL_QA.md`](PHASE1_LOCAL_QA.md))  
**Company:** Digital Fraud Safety India Pvt. Ltd. · **Product:** Digital Guardian  
**Official site:** https://www.digitalfraudsafe.in · **Support:** support@digitalfraudsafe.in

---

## Executive summary

Phase 1 delivered the **safety engine**, **API**, and a **production-quality web portal** (47 tools — far beyond the original 3-tool MVP). Phase 2 focuses on what is **not built yet**:

1. **Mobile apps** (Android + iOS) — primary Phase 2 investment  
2. **Account system** (OTP login + registered quotas)  
3. **Hindi UI** on key web surfaces  
4. **Store readiness** (TestFlight, Play internal track)

Web tool expansion is largely **done**; avoid spending Phase 2 sprints on more web tools unless product discovers gaps.

---

## Phase 2 goals (from PRD / PHASE_READINESS)

| Goal | Success metric |
|------|------------------|
| Android app MVP | All check types, Scam Mode ≤2 taps, share intent |
| iOS app MVP | Parity with Android core flows |
| Auth + quotas | OTP login; 5 checks/month free (registered) |
| Hindi web UI | Top 5 pages reviewed in Hindi |
| SEO / share | OG tags verified on real devices (partially done) |

---

## Recommended timeline (14 weeks max per gate doc)

### Weeks 1–2 — Foundation (backend + design)

**Engineering**
- [x] `POST /api/v1/auth/otp/send` + `POST /api/v1/auth/otp/verify`
- [x] JWT access + refresh tokens (dev OTP `123456` in Development)
- [x] Quota service: anonymous 5/day, registered 5/month
- [ ] OpenAPI v1 update + run `scripts/generate-mobile-clients.ps1`
- [x] Dev note: align Redis instance (host vs Docker) — see Phase 1 QA notes

**Design / product**
- [ ] Finalize mobile home, Scam Mode, result card (extend wireframes)
- [ ] App icon + splash using `public/brand/logo-mark.svg`
- [ ] Hindi copy pass for home, result, DO NOT list

**Exit criteria:** Mobile can authenticate and call `POST /public/checks` with Bearer token; quota enforced in integration tests.

---

### Weeks 3–6 — Android first

**Why Android first:** Larger target audience in India; share intents from WhatsApp are critical.

- [x] Kotlin project scaffold in `android/` (Gradle + Compose + navigation)
- [x] Login + message check + result flow (OTP → JWT → `POST /checks` → result screen)
- [x] Home screen + bottom nav (Home / History / Profile)
- [x] Check types: message, URL, UPI payment, phone
- [x] Scam Mode STOP screen (≤2 taps from home)
- [x] Share Intent from WhatsApp → pre-filled check
- [x] Brand UI theme aligned with web (`#2563EB` navy/blue)
- [x] Core screens: screenshot, QR, history polish, onboarding (3 screens)
- [x] Hindi UI strings (`values-hi`)
- [x] App icon + splash from brand
- [x] AI-themed home UI + web-parity tool icons
- [x] Government Notice check (digital arrest / CBI / ED)
- [x] Scam Mode: reporting help (1930, cybercrime.gov.in), remote-access warning
- [x] Result: reporting links, share, haptic on high/critical
- [x] Account deletion (`DELETE /users/me`)
- [ ] Push notification stub (FCM setup, no family alerts yet — Phase 3)
- [ ] Internal testing track on Google Play Console

**Exit criteria:** 2-W1–2-W4 equivalent on Android; crash-free dogfood ≥99% over 7 days.

---

### Weeks 7–10 — iOS parity

- [ ] Swift/SwiftUI scaffold in `ios/`
- [ ] Feature parity with Android core (check types, result, history)
- [ ] Share Extension for WhatsApp / Messages
- [ ] TestFlight build; App Privacy labels
- [ ] Scam Mode ≤2 taps

**Exit criteria:** 2-IOS1–2-IOS6 checklist items; TestFlight to 10+ testers.

---

### Weeks 11–12 — Web Phase 2 finish

Already done or partial — verify and close:

- [x] All free tools live (47 tools)
- [ ] Hindi UI: home, `/check/message`, result page, FAQ, contact
- [x] Open Graph on result pages (verify WhatsApp preview on phone)
- [ ] Free account login on web (OTP)
- [ ] Sitemap + 15 SEO FAQ pages (optional stretch)

---

### Weeks 13–14 — Hardening + gate review

- [ ] Load test: 1K concurrent checks (`2-E5`)
- [ ] OWASP dependency scan (`dotnet list package --vulnerable`, `npm audit`)
- [ ] Update `docs/PHASE_READINESS.md` Phase 2 column
- [ ] Informal beta: 100 mobile + web users
- [ ] Phase 2 sign-off table

---

## Team RACI (suggested)

| Area | Owner | Support |
|------|-------|---------|
| Android app | Mobile lead | Backend (API contracts) |
| iOS app | Mobile lead | Design |
| Auth + quotas | Backend lead | Mobile |
| Hindi content | Product + native speaker review | Web |
| Security review | Security / Eng lead | Before TestFlight public |

---

## Technical decisions to lock in Week 1

1. **OTP provider:** MSG91 / Twilio / AWS SNS — pick one for India delivery  
2. **Mobile state:** Native (Kotlin + SwiftUI) vs cross-platform — recommend **native** for share extensions & call screening path (Phase 4)  
3. **API base URL:** `https://api.digitalfraudsafe.in/api/v1` (update from legacy `digitalguardian.in` in docs/CI)  
4. **Redis in dev:** Document single Redis target (Windows service vs Docker) to avoid rate-limit QA confusion  

---

## Out of scope for Phase 2 (Phase 3+)

- Family alerts / trusted contacts  
- Call screening / Call Directory  
- Subscriptions (₹49 / ₹99) — Phase 5  
- RECOVER / incident PDF export — Phase 6  

---

## Immediate next actions (this week)

1. ✅ Complete Phase 1 automated QA — `.\scripts\phase1-qa-run.ps1`  
2. ☐ Manual browser pass — screenshot tool, cookie banner, mobile scroll-to-top (30 min)  
3. ☐ Share LAN link with 5–10 testers; collect feedback  
4. ☐ Product sign-off on Phase 1 QA doc  
5. ☐ Create `android/` Gradle project + API client from OpenAPI  
6. ☐ Schedule OTP provider account setup  

---

## References

- Phase gates: [`PHASE_READINESS.md`](PHASE_READINESS.md)  
- Phase 1 QA: [`PHASE1_LOCAL_QA.md`](PHASE1_LOCAL_QA.md)  
- Security: [`SECURITY_PHASE1.md`](SECURITY_PHASE1.md)  
- API: [`api/openapi.yaml`](api/openapi.yaml)  
- Wireframes: `/wireframes/mobile-home`, `/wireframes/scam-mode`
