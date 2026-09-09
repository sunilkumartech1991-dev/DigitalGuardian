# Digital Guardian — Phase Readiness Gates

**Purpose:** No development starts on a phase until **all mandatory items** for the prior gate are signed off.  
**Sign-off roles:** Product (P), Engineering Lead (E), AI/ML (A), Design (D), Security (S)

**Legend:** 🔴 Blocker (must pass) · 🟡 Should have · 🟢 Nice to have

---

## How to Use This Document

1. Complete all 🔴 items for Phase N **before** writing production code for Phase N.
2. Phase 0 is pre-work; Phase 1 cannot start until Phase 0 gate passes.
3. Record sign-off in the table at the bottom of each phase section.
4. If a 🔴 item fails, fix or descope before proceeding.

---

## Phase 0 Gate — Foundation (Before ANY Development)

**Target completion:** End of Week 4  
**Unlocks:** Phase 1 (Safety Engine + Web MVP)

### Product & Research 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 0-P1 | ≥20 user interviews completed | Interview notes + synthesis doc (`docs/research/interview-synthesis.md`) | ✅ |
| 0-P2 | Top 5 pain points documented | Listed in PRD §2 with quotes | ✅ |
| 0-P3 | PRD v1 approved | `docs/PRD.md` reviewed and signed | ✅ |
| 0-P4 | MVP scope frozen | `docs/MVP_SCOPE_FREEZE.md` | ✅ |
| 0-P5 | Pricing hypothesis documented | `docs/research/pricing-validation-plan.md` | ✅ |

### Design 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 0-D1 | Wireframes: 3 Phase 1 web tools | Message, URL, Screenshot — `/check/*` + wireframes | ✅ |
| 0-D2 | Wireframes: Result card (shared) | `/wireframes/result?level=low\|critical` | ✅ |
| 0-D3 | Wireframes: Mobile home + Scam Mode | `/wireframes/mobile-home`, `/wireframes/scam-mode` | ✅ |
| 0-D4 | Copy deck: DO NOT / Recommended actions | `docs/design/copy-deck-en-hi.md` | ✅ |
| 0-D5 | Accessibility notes for 50+ users | `docs/design/accessibility-notes.md` | ✅ |

### AI / Data 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 0-A1 | Scam taxonomy v1 schema | `datasets/scam-taxonomy/schema.json` | ✅ |
| 0-A2 | ≥50 seed cases in taxonomy | 55 cases in `seed-cases.json` | ✅ |
| 0-A3 | Eval dataset ≥400/500 cases | 500 cases in `datasets/eval/cases.jsonl` | ✅ |
| 0-A4 | Initial rule weights doc | `docs/architecture/rule-weights-v1.md` | ✅ |
| 0-A5 | FP/FN evaluation criteria defined | PRD §8 + `datasets/eval/README.md` | ✅ |

### Engineering 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 0-E1 | Monorepo scaffolded | `backend/`, `web/`, `android/`, `ios/`, `datasets/` | ✅ |
| 0-E2 | Dev environment live | Local: `docker-compose.yml` (Postgres+Redis). AWS: Phase 1 | 🟡 |
| 0-E3 | CI pipeline runs on PR | `.github/workflows/ci.yml` | ✅ |
| 0-E4 | OpenAPI v0 reviewed | `docs/api/openapi.yaml` | ✅ |
| 0-E5 | DB schema v1 reviewed | `docs/architecture/database-schema-v1.sql` | ✅ |
| 0-E6 | Domain + SSL provisioned | `docs/ops/accounts-checklist.md` — fill when ready | ☐ |
| 0-E7 | Apple Developer + Google Play accounts | `docs/ops/accounts-checklist.md` — fill when ready | ☐ |

### Legal / Ops 🟡

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 0-L1 | Privacy policy draft | `docs/legal/privacy-policy-draft.md` | ✅ |
| 0-L2 | Terms of service draft | `docs/legal/terms-draft.md` | ✅ |
| 0-L3 | Product name / brand finalized | **Digital Guardian** | ✅ |

### Phase 0 Sign-Off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Product | | | ☐ |
| Engineering | | | ☐ |
| AI/ML | | | ☐ |
| Design | | | ☐ |

---

## Phase 1 Gate — Safety Engine + Web MVP (Before Phase 2)

**Local QA (no staging):** [`docs/PHASE1_LOCAL_QA.md`](PHASE1_LOCAL_QA.md) · **Phase 2 plan:** [`docs/PHASE2_KICKOFF.md`](PHASE2_KICKOFF.md) · **Security:** [`docs/SECURITY_PHASE1.md`](SECURITY_PHASE1.md) · **Logs:** [`docs/LOG_AUDIT.md`](LOG_AUDIT.md)

**Target completion:** End of Week 8  
**Unlocks:** Phase 2 (Full free tools + mobile apps)

### Safety Engine 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 1-A1 | Rule engine v1: ≥20 rules live | Unit tests per rule | ✅ |
| 1-A2 | Reputation engine v1 | Domain + phone seed lists loaded | ✅ |
| 1-A3 | AI orchestration v1 | LLM called only when rule score 30–70 | ✅ |
| 1-A4 | OCR pipeline works | Screenshot → text → score E2E | ✅ |
| 1-A5 | Eval: ≥85% obvious scam detection | Eval report `datasets/eval/reports/phase1.md` | ✅ |
| 1-A6 | Eval: ≤10% FP on genuine messages | Same report | ✅ |
| 1-A7 | Borderline cases prefer "cannot confirm safe" | Manual review of 50 borderline cases | ✅ |
| 1-A8 | 500-case dataset complete | All labeled | ✅ |

### Web (3 tools) 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 1-W1 | `/check/message` live on staging | Manual QA checklist passed | ☐ |
| 1-W2 | `/check/url` live on staging | Manual QA checklist passed | ☐ |
| 1-W3 | `/check/screenshot` live on staging | Manual QA checklist passed | ☐ |
| 1-W4 | Shared result page `/check/result/{id}` | All 4 risk levels render correctly | ✅ Local QA |
| 1-W5 | WhatsApp share generates valid link | Test on Android + iOS | 🟡 Local / LAN |
| 1-W6 | Anonymous rate limit 5/day/IP | Load test or manual verification | ✅ |
| 1-W7 | Feedback collection works | Data in DB | ✅ With Postgres |
| 1-W8 | Privacy policy linked | Footer on all pages | ✅ |
| 1-W9 | p95 text/URL latency <5s | `scripts/benchmark-latency.ps1` | 🟡 Run locally |
| 1-W10 | p95 screenshot latency <15s | Same | 🟡 Manual + OCR |

### Backend 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 1-E1 | `POST /api/v1/public/checks` stable | Contract tests pass | ✅ |
| 1-E2 | Async screenshot polling works | `GET /checks/{id}` status flow | ✅ |
| 1-E3 | Error handling: invalid input, timeout, rate limit | API returns correct HTTP codes | ✅ |
| 1-E4 | No PII in logs | `docs/LOG_AUDIT.md` | ✅ |
| 1-E5 | TLS + encryption at rest verified | Infra checklist | ☐ Deploy-time |

### Validation 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 1-V1 | ≥50 real users tested informally | Feedback summary | ☐ |
| 1-V2 | Zero critical safety bugs open | Bug tracker | ☐ |
| 1-V3 | Security review Phase 1 | `docs/SECURITY_PHASE1.md` | 🟡 Self-review done |

### Phase 1 Sign-Off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Product | | | ☐ |
| Engineering | | | ☐ |
| AI/ML | | | ☐ |
| Design | | | ☐ |
| Security | | | ☐ |

---

## Phase 2 Gate — Full Free Tools + Mobile (Before Phase 3)

**Target completion:** End of Week 14  
**Unlocks:** Phase 3 (Family protection)  
**Status tracker:** [`docs/PHASE2_STATUS.md`](PHASE2_STATUS.md) — Android-first, iOS deferred

### Web — All 10 tools 🟡

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 2-W1 | All 9 blueprint tools + payment live | Tool URLs checklist | ☑ code (47 tools) |
| 2-W2 | Category hints wired correctly | Gov/job/investment tests pass | ☑ code — QA pending |
| 2-W3 | QR decode → URL/UPI check E2E | Test cases | ☑ code |
| 2-W4 | Phone reputation UI shows report count | Manual QA | ☑ code — QA pending |
| 2-W5 | Hindi UI on top 5 pages | Language review | ☑ toggle + hero — native review |
| 2-W6 | ≥15 SEO FAQ pages published | Sitemap | ☑ 55 `/faq/*` pages + sitemap |
| 2-W7 | Open Graph tags for WhatsApp preview | Share test | ☑ code — device test pending |
| 2-W8 | Free account OTP login works | 10 checks/month enforced | ☑ `/login` + quota API |

### Android 🟡

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 2-AND1 | All check types on home screen | QA matrix | ☑ code — QA pending |
| 2-AND2 | Share Intent from WhatsApp | E2E test | ☑ code — QA pending |
| 2-AND3 | Scam Mode ≤2 taps from home | UX test | ☑ |
| 2-AND4 | History shows last 10 checks | Free tier | ☑ |
| 2-AND5 | Account deletion works | GDPR-style flow | ☑ |
| 2-AND6 | Internal test track build uploaded | Play Console | ☑ AAB ready — upload pending |
| 2-AND7 | Crash-free ≥99% in dogfood | Crashlytics 7-day | ☑ stub — Firebase + 7d pending |

### iOS 🔴 (deferred)

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 2-IOS1–8 | iOS parity + TestFlight | — | ☐ Phase 3+ |

### Backend 🟡

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 2-E1 | Auth OTP flow complete | Register, login, refresh | ☑ + tests |
| 2-E2 | Quota service: 10/month free, 5/day anonymous | Integration tests | ☑ |
| 2-E3 | All check types in API | message, url, screenshot, phone, qr, payment | ☑ |
| 2-E4 | OpenAPI v1 published | Mobile clients generated | ☑ spec — regen optional |
| 2-E5 | Load test: 1K concurrent checks | Report | ☑ script — run on staging |

### Phase 2 Sign-Off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Product | | | ☐ |
| Engineering | | | ☐ |
| AI/ML | | | ☐ |
| Design | | | ☐ |

---

## Phase 3 Gate — Family Protection (Before Phase 4)

**Target completion:** End of Week 18  
**Unlocks:** Phase 4 (PROTECT layer)

### Family Features 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 3-F1 | Add trusted contact E2E (both platforms) | QA script | ☐ |
| 3-F2 | Invite SMS/deep link works | 10 test invites | ☐ |
| 3-F3 | Protected user consent screen | Legal review | ☐ |
| 3-F4 | Critical (≥80) check triggers alert | Integration test | ☐ |
| 3-F5 | Alert payload has NO raw message by default | Privacy audit | ☐ |
| 3-F6 | Push received on Android + iOS | FCM + APNs test | ☐ |
| 3-F7 | Hindi alert templates | Language review | ☐ |
| 3-F8 | 10 pilot families complete full flow | Pilot report | ☐ |

### Web 🟡

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 3-W1 | Family invite landing page | `/invite/{token}` | ☐ |
| 3-W2 | Web Scam Mode emergency stub | Static page live | ☐ |
| 3-W3 | All 9 tools available in Hindi | Content review | ☐ |

### Phase 3 Sign-Off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Product | | | ☐ |
| Engineering | | | ☐ |
| Security | | | ☐ |

---

## Phase 4 Gate — PROTECT Layer (Before Phase 5)

**Target completion:** End of Week 24  
**Unlocks:** Phase 5 (Monetization + beta launch)

### Policy & Legal 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 4-L1 | Google Play policy review for call screening | Written approval | ☐ |
| 4-L2 | App Store policy review for Call Directory | Written approval | ☐ |
| 4-L3 | Feature parity matrix published | In-app + web docs | ☐ |
| 4-L4 | No covert monitoring features in build | Code audit | ☐ |

### PROTECT Features 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 4-P1 | Android Call Screening opt-in flow | QA + policy | ☐ |
| 4-P2 | iOS Call Directory populated ≥10K numbers | Bundle verified | ☐ |
| 4-P3 | Protection Mode toggle both platforms | QA | ☐ |
| 4-P4 | On-device rules JSON sync | OTA update test | ☐ |
| 4-P5 | Caller lookup <200ms p95 | Redis benchmark | ☐ |
| 4-P6 | `/threats` trending numbers page live | Web QA | ☐ |

### Phase 4 Sign-Off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Product | | | ☐ |
| Engineering | | | ☐ |
| Security | | | ☐ |
| Legal | | | ☐ |

---

## Phase 5 Gate — Beta Launch (Before Phase 6)

**Target completion:** End of Week 28  
**Unlocks:** Phase 6 (RECOVER + scale)

### Store Launch 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 5-S1 | Google Play listing approved | Store URL | ☐ |
| 5-S2 | App Store listing approved | Store URL | ☐ |
| 5-S3 | Subscriptions pass store review | Both platforms | ☐ |
| 5-S4 | Privacy policy + data safety forms complete | Both stores + web | ☐ |
| 5-S5 | Support email + runbook published | `docs/support/runbook.md` | ☐ |

### Monetization 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 5-M1 | Free tier 5/month enforced web + app | Integration tests | ☐ |
| 5-M2 | Personal ₹49/mo purchase E2E | Test purchases | ☐ |
| 5-M3 | Family ₹99/mo purchase E2E | 5-member group | ☐ |
| 5-M4 | Receipt validation server-side | Webhook tests | ☐ |
| 5-M5 | Upgrade CTAs on web result cards | QA | ☐ |
| 5-M6 | Referral tracking live | Analytics verify | ☐ |

### Quality 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 5-Q1 | OWASP MASVS checklist passed | Security report | ☐ |
| 5-Q2 | Pen test completed (or scheduled) | Report / date | ☐ |
| 5-Q3 | 1,000+ beta users onboarded | Analytics | ☐ |
| 5-Q4 | Cost per free user ≤₹5/month | Cost dashboard | ☐ |
| 5-Q5 | Crash-free ≥99.5% | 14-day metrics | ☐ |

### Phase 5 Sign-Off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Product | | | ☐ |
| Engineering | | | ☐ |
| Security | | | ☐ |
| Ops | | | ☐ |

---

## Phase 6 Gate — RECOVER + Scale

**Target completion:** End of Month 9  
**Unlocks:** B2B2C outreach, public scale marketing

### RECOVER Features 🔴

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 6-R1 | Incident builder E2E | Create → evidence → export PDF | ☐ |
| 6-R2 | Recovery guide pages live | `/recover` + SEO | ☐ |
| 6-R3 | Report scam form feeds intel DB | Anonymization verified | ☐ |
| 6-R4 | ≥50 users exported incident PDF | Usage metric | ☐ |
| 6-R5 | Official reporting links verified | cybercrime.gov.in, 1930 | ☐ |

### Scale 🟡

| # | Item | Evidence required | Status |
|---|------|-------------------|--------|
| 6-S1 | 10,000 protected users | Analytics | ☐ |
| 6-S2 | B2B2C API spec published | `docs/api/partner-api.md` | ☐ |
| 6-S3 | Second language expansion plan | Product doc | ☐ |

### Phase 6 Sign-Off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Product | | | ☐ |
| Engineering | | | ☐ |
| Security | | | ☐ |

---

## Change Control

If a 🔴 gate item cannot pass:

1. **Fix** — Extend phase by ≤1 week with written plan  
2. **Descope** — Move feature to next phase; update PRD §14 matrix  
3. **Never** — Ship with known false-negative risk on obvious scams  

All descope decisions require Product + Engineering sign-off.
