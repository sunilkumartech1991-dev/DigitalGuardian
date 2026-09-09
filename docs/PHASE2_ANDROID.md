# Phase 2 — Android-first (iOS deferred)

**Goal:** Ship a production-quality Android super app for digital scam protection.  
**iOS:** Skipped for this phase — revisit after Android Play internal track + dogfood.

**Master status:** [PHASE2_STATUS.md](./PHASE2_STATUS.md)

---

## Step-by-step checklist

### Step 1 — Dev on real phone
- [x] Build flavors: `emulator` (AVD) vs `lan` (physical phone)
- [x] Set `DG_API_HOST` in `android/gradle.properties` to your PC Wi‑Fi IP
- [x] Quota API + Profile shows checks used / remaining
- [x] Token refresh on 401 (stay logged in longer)
- [x] Paste from clipboard on check screens
- [ ] Install on your phone and run full QA matrix *(manual)*

### Step 2 — Play Console internal testing
- [x] Upload keystore script + signed AAB build (`productionRelease`)
- [ ] Create app in Google Play Console *(manual)*
- [ ] Upload AAB to **Internal testing** *(manual)*
- [ ] Add testers + share opt-in link *(manual)*

**Guide:** [PLAY_INTERNAL_TESTING.md](./PLAY_INTERNAL_TESTING.md)

### Step 3 — Firebase (crash + push stub)
- [x] Crashlytics + FCM code stub (conditional on `google-services.json`)
- [ ] Create Firebase project, add Android app *(manual)*
- [ ] Download `google-services.json` → `android/app/` *(manual)*
- [ ] Enable Crashlytics — 7-day dogfood ≥99% crash-free *(manual)*

Copy from `android/app/google-services.json.example` after Firebase setup.

### Step 4 — Staging API (no PC required)
- [x] `production` flavor + `DG_API_URL` override
- [x] MSG91 sender stub (`Msg91:AuthKey`, `Msg91:TemplateId`)
- [ ] Deploy backend to staging (`https://api.digitalfraudsafe.in`) *(manual)*

### Step 5 — Web Phase 2
- [x] OTP login (`/login`, `/account`) + 10 checks/month
- [x] Hindi toggle on home + FAQ headings
- [x] SEO FAQ pages (`/faq/[slug]`) + sitemap (55 pages)
- [x] Open Graph on layout + result pages
- [ ] Hindi copy review by native speaker *(manual)*

### Step 6 — Hardening + Phase 2 sign-off
- [x] `phase2-qa-run.ps1` + `load-test-checks.ps1`
- [ ] Load test 1K concurrent on staging *(run script)*
- [ ] Informal beta (~100 users) *(manual)*
- [ ] Product / Eng sign-off *(manual)*

```powershell
.\scripts\phase2-qa-run.ps1
.\scripts\load-test-checks.ps1 -Requests 1000 -Concurrency 100
```

---

## Android gate items

| ID | Item | Status |
|----|------|--------|
| 2-AND1 | All check types on home | Built — QA pending |
| 2-AND2 | WhatsApp share intent | Built — QA pending |
| 2-AND3 | Scam Mode ≤2 taps | Done |
| 2-AND4 | History last 10 | Done |
| 2-AND5 | Account deletion | Done |
| 2-AND6 | Play internal track | AAB ready — upload pending |
| 2-AND7 | Crash-free dogfood 7d | Code ready — Firebase + 7d metrics pending |

---

## Out of scope (Phase 3+)

- iOS / TestFlight
- Family alerts / trusted contacts
- Call screening
- Paid subscriptions
