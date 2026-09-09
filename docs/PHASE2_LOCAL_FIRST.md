# Phase 2 — Local-first development (before live deploy / Play)

**Your approach:** Finish all app + backend development on local/USB first.  
**Defer until API is live:** Play upload, staging deploy, Firebase dogfood, beta, sign-off.

---

## What is DONE locally (code)

| Area | Status |
|------|--------|
| Android app (7 tools, Scam Mode, share, history, deletion, Hindi) | Done |
| Build flavors: emulator, lan, usb, hotspot, production | Done |
| Web (tools, OTP login, FAQ SEO, Hindi toggle) | Done |
| Backend (auth, refresh, quota 10/mo, checks, MSG91 stub) | Done |
| Phone dev via USB | `install-phone-usb.ps1` |
| Play AAB script (build only — do not upload yet) | Ready when you are |

---

## Local dev — finish these before any live deploy

| # | Task | How | Why |
|---|------|-----|-----|
| 1 | **Daily dev loop** | USB + local API | Your main workflow |
| 2 | **Automated QA** | `.\scripts\phase2-qa-run.ps1` | Catch regressions |
| 3 | **Load test (local)** | API on PC + `load-test-checks.ps1` | Gate 2-E5 locally |
| 4 | **OpenAPI sync** | Update `docs/api/openapi.yaml` + `generate-mobile-clients.ps1` | Gate 2-E4 |
| 5 | **Firebase in code (optional now)** | Add `google-services.json`, build usbDebug | Crashlytics wiring test — no Play needed |
| 6 | **Polish / bugs** | Fix anything from your QA notes | — |

### Local dev commands

```powershell
# Terminal 1 — API (always on PC)
cd C:\DigitalGuardian\backend
dotnet run --project src/DigitalGuardian.Api --no-launch-profile --urls http://0.0.0.0:5080

# Terminal 2 — Web (optional)
cd C:\DigitalGuardian\web
npm run dev

# Phone — USB (ignore LAN/Wi-Fi)
cd C:\DigitalGuardian
.\scripts\install-phone-usb.ps1

# Login: 9876543210 / OTP 123456
```

```powershell
# Full automated check
.\scripts\phase2-qa-run.ps1

# Load test against local API
.\scripts\load-test-checks.ps1 -BaseUrl http://127.0.0.1:5080 -Requests 200 -Concurrency 20
```

---

## AFTER local dev is complete → then live / Play

Do these **only when** `https://api.digitalfraudsafe.in` (or staging) is deployed:

| Phase | Task | Doc |
|-------|------|-----|
| A | Deploy staging API + MSG91 | [STAGING_DEPLOY.md](./STAGING_DEPLOY.md) |
| B | Set `DG_API_URL`, rebuild **production** AAB | `play-release.ps1` |
| C | Play internal upload | [PLAY_INTERNAL_TESTING.md](./PLAY_INTERNAL_TESTING.md) |
| D | Firebase + 7-day dogfood | [FIREBASE_SETUP.md](./FIREBASE_SETUP.md) |
| E | Informal beta + sign-off | [PHASE_READINESS.md](./PHASE_READINESS.md) |

**Play upload without live API = testers cannot log in or run checks.** Correct to wait.

---

## Phase 2 gate mapping (honest)

| Gate | Local dev | Needs live API |
|------|-----------|----------------|
| 2-AND1–5 App features | QA done (USB) | — |
| 2-E1–E3 Backend | Done | — |
| 2-E4 OpenAPI | Local | — |
| 2-E5 Load test | Local script | Optional on staging |
| 2-AND6 Play internal | — | Yes |
| 2-AND7 Crashlytics 7d | — | Yes (Play + Firebase) |
| 2-W8 Web OTP vs live | Works locally | Real SMS needs MSG91 on server |

---

## iOS

Deferred (Phase 3+).
