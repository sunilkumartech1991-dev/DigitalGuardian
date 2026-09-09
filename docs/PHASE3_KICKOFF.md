# Phase 3 — Family protection (local dev)

Phase 3 adds **trusted contacts**, **invite/consent**, **privacy-safe high-risk alerts**, **web Scam Mode**, and **Hindi tool copy**. Built locally first (USB + `localhost:5080`); staging, real FCM/SMS, and pilot families come later.

## What is implemented

| Gate | Feature | Status |
|------|---------|--------|
| 3-F1 | Add trusted contact E2E | ✅ API + Android UI |
| 3-F2 | Invite SMS / deep link | ✅ Invite URL + SMS log stub (MSG91 later) |
| 3-F3 | Protected user consent screen | ✅ Android + web |
| 3-F4 | Critical (≥80) check triggers alert | ✅ On authenticated checks |
| 3-F5 | Alert payload has NO raw message | ✅ Push body + data keys only |
| 3-F6 | Push on Android | 🟡 Logs in dev; real FCM when Firebase Admin wired |
| 3-F7 | Hindi alert templates | ✅ Backend `BuildMessage` hi/en |
| 3-F8 | 10 pilot families | ☐ Later |
| 3-W1 | `/invite/{token}` landing | ✅ Web page |
| 3-W2 | Web Scam Mode emergency stub | ✅ `/scam-mode` |
| 3-W3 | All 9 tools in Hindi | ✅ PRD tools #1–#9 via `tool-i18n.ts` |

## Web Scam Mode (3-W2)

- **URL:** `http://localhost:3000/scam-mode`
- Red full-screen emergency UI (matches Android Scam Mode)
- Call **1930**, link **cybercrime.gov.in**, check message / gov notice
- Hindi via header language toggle
- Linked from: home hero, header **Scam Mode** button, high/critical result cards

## Hindi tools (3-W3)

Nine PRD core tools with Hindi title, headline, subhead, placeholder, badge, education:

`message`, `whatsapp`, `phone`, `url`, `qr`, `screenshot`, `government-notice`, `investment`, `job`

Toggle **हिं** in the header on home or any check page.

## Local workflow

1. Start API: `scripts/start-phone-api.ps1`
2. Start web: `cd web && npm run dev`
3. Install app: `scripts/install-phone-usb.ps1`

## Family flow (unchanged)

See `scripts/phase3-family-qa.ps1` for curl steps.

Family invite creation now logs: `Family invite SMS (dev): to=… url=…`

## Deferred

- MSG91 real SMS for invites (logs only until template configured)
- iOS family UI
- Tool #10 (payment) Hindi — gate is 9 tools only

## Production (Oracle VM)

1. Run DB migration: `docs/architecture/database-schema-v1-phase3-migrate.sql`
2. Deploy API with Postgres family + device stores (not in-memory)
3. Add Firebase service account → `backend/secrets/firebase-service-account.json`
4. Set `FIREBASE_PROJECT_ID` in `.env.staging` · rebuild API
5. Android: `google-services.json` · build `0.4.0-phase3` production APK

See **[PHASE3_ANDROID.md](./PHASE3_ANDROID.md)** for full checklist.

## Next steps

1. Wire Firebase Admin for real push (3-F6) — config on VM
2. MSG91 for invite SMS (3-F2 production)
3. Phase 3 sign-off QA with 2 test families (3-F8)
