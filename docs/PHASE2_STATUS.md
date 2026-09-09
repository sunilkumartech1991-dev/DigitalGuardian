# Phase 2 completion tracker — Android-first (iOS deferred)
# Last updated: Phase 2 engineering pass

## Summary

| Area | Code complete | Needs your action |
|------|---------------|-------------------|
| Android app | Yes | Play upload, Firebase project, 7d dogfood |
| Web Phase 2 | Yes | Hindi copy review, manual share test |
| Backend | Yes | Staging deploy, MSG91 keys |
| iOS | Deferred | Phase 3+ |
| Sign-off | — | Product / Eng approval |

**Run automated verification:** `.\scripts\phase2-qa-run.ps1`

---

## Android (2-AND1 – 2-AND7)

| ID | Item | Status |
|----|------|--------|
| 2-AND1 | All 7 check types on home | QA done |
| 2-AND2 | WhatsApp share intent | QA done |
| 2-AND3 | Scam Mode ≤2 taps | Done |
| 2-AND4 | History last 10 | Done |
| 2-AND5 | Account deletion | Done |
| 2-AND6 | Play internal track | AAB + scripts ready — **you upload to Play Console** |
| 2-AND7 | Crash-free 7d dogfood | Firebase wired — **add google-services.json + 7 days metrics** |

Build flavors: `emulator`, `lan`, `production`  
Play AAB: `.\scripts\android-bundle-play.ps1`

---

## Web (2-W1 – 2-W8)

| ID | Item | Status |
|----|------|--------|
| 2-W1 | All tools + payment | Done (47 tools) |
| 2-W2 | Category hints | Done |
| 2-W3 | QR decode E2E | Done |
| 2-W4 | Phone reputation UI | Done |
| 2-W5 | Hindi top 5 pages | Toggle on home/FAQ; EN/HI hero — **native review** |
| 2-W6 | ≥15 SEO FAQ pages | Done — `/faq/[slug]` + sitemap (55 pages) |
| 2-W7 | Open Graph | Done on layout + result pages — **WhatsApp share test** |
| 2-W8 | OTP login + quota | Done — `/login`, `/account`, 10/month |

---

## Backend (2-E1 – 2-E5)

| ID | Item | Status |
|----|------|--------|
| 2-E1 | Auth OTP + refresh | Done + tests |
| 2-E2 | Quota 10/month registered | Done (`RateLimits.AuthenticatedMonthly = 10`) |
| 2-E3 | All check types in API | Done |
| 2-E4 | OpenAPI + mobile clients | Spec at `docs/api/openapi.yaml`; run `generate-mobile-clients.ps1` |
| 2-E5 | Load test 1K concurrent | Script: `.\scripts\load-test-checks.ps1 -Requests 1000 -Concurrency 100` |

MSG91: `Msg91SmsSender` + config keys `Msg91:AuthKey`, `Msg91:TemplateId` (set `Auth:DevMode=false`)

---

## Steps checklist (PHASE2_ANDROID.md)

| Step | Engineering | Your action |
|------|-------------|-------------|
| 1 Dev phone | Done | QA complete (USB) |
| 2 Play internal | AAB script ready | **Upload now** — `play-release.ps1` |
| 3 Firebase | Code + FCM stub done | `google-services.json` + rebuild |
| 4 Staging API | `production` flavor + MSG91 stub | Deploy `api.digitalfraudsafe.in` |
| 5 Web finish | Login, Hindi toggle, FAQ SEO | Copy review |
| 6 Hardening | QA + load-test scripts | Beta 100 users, sign-off table |

---

## Explicitly out of scope (Phase 2)

- iOS / TestFlight (deferred)
- Family alerts / FCM beyond token stub
- Paid subscriptions
- Product/Eng formal sign-off (requires humans)

---

## Recommended order to close Phase 2

1. `.\scripts\phase2-qa-run.ps1` — all green locally  
2. Phone QA with `lanDebug` + backend on LAN  
3. Deploy staging API + set `DG_API_URL`  
4. Upload AAB to Play internal testing  
5. Add `google-services.json`, ship to testers, watch Crashlytics 7 days  
6. Informal beta (~100 users)  
7. Fill sign-off table in `PHASE_READINESS.md`
