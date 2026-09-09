# Phase 3 — Android + production checklist

Family protection: trusted contacts, invite/consent, high-risk push alerts.

**Prerequisite:** Live API at `https://api.digitalfraudsafe.in` · production APK (`productionRelease`)

---

## What Phase 3 adds

| Gate | Feature | Android | Backend |
|------|---------|---------|---------|
| 3-F1 | Add trusted contact | Profile → Family protection | Postgres `family_contacts` |
| 3-F2 | Invite link / SMS | Copy link · deep link `/invite/{token}` | `family_invites` table |
| 3-F3 | Consent screen | Accept invite flow | API accept |
| 3-F4 | Critical check → alert | Push notification | Score ≥ 80 |
| 3-F5 | No raw message in push | ✅ | Privacy-safe body |
| 3-F6 | Real FCM push | `google-services.json` + token upload | Firebase Admin JSON |
| 3-F7 | Hindi alerts | Locale from user profile | `BuildMessage(hi)` |
| 3-F8 | Pilot families | Manual QA | — |

---

## 1. Firebase (required for push — 3-F6)

1. [Firebase Console](https://console.firebase.google.com/) → add Android app `in.digitalfraudsafe.guardian`
2. Download **`google-services.json`** → `android/app/google-services.json`
3. Enable **Crashlytics** + **Cloud Messaging**
4. Project settings → Service accounts → **Generate private key**
5. Save as `backend/secrets/firebase-service-account.json` on the VM (never commit)

On VM `.env.staging`:

```env
FIREBASE_PROJECT_ID=your-firebase-project-id
FIREBASE_CREDENTIALS_PATH=/run/secrets/firebase-service-account.json
```

Rebuild API:

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build api
```

Logs should show: `Firebase Admin initialized for FCM`

---

## 2. Database migration (production VM)

Run once if Postgres existed before Phase 3:

```bash
cd /opt/digitalguardian
docker exec -i dg-postgres psql -U digitalguardian -d digitalguardian \
  < docs/architecture/database-schema-v1-phase3-migrate.sql
```

---

## 3. Build Phase 3 Android APK

```powershell
cd C:\DigitalGuardian
.\scripts\android-build-production.ps1
adb install -r android\app\build\outputs\apk\production\release\app-production-release.apk
```

Version: **0.4.0-phase3** · API: `https://api.digitalfraudsafe.in/api/v1/`

---

## 4. End-to-end family test (two phones)

### Phone A — Protector (e.g. your number)

1. Install production APK · log in with OTP
2. Profile → **Family protection**
3. Enter protected person's phone → **Create invite**
4. Copy link: `https://www.digitalfraudsafe.in/invite/{token}`

### Phone B — Protected (parent / family member)

1. Install APK · log in with **that phone number**
2. Open invite link (WhatsApp or browser → opens app)
3. Review consent → **Accept**
4. Run a **high-risk check** (e.g. digital arrest / CBI message)

### Phone A — Expect push

- Notification: "family alert" (no message content)
- Tap → opens check result

---

## 5. Automated API smoke test

Local (dev OTP `123456`):

```powershell
.\scripts\phase3-family-qa-run.ps1
```

Production (when `AUTH_DEV_MODE=false`, use real OTP):

```powershell
$env:PHASE3_API_BASE = "https://api.digitalfraudsafe.in/api/v1"
.\scripts\phase3-production-qa.ps1
```

---

## 6. Deep links

| Link | Opens |
|------|--------|
| `https://www.digitalfraudsafe.in/invite/{token}` | Consent screen (production) |
| `digitalguardian://invite/{token}` | Consent screen (dev) |

Test:

```bash
adb shell am start -a android.intent.action.VIEW \
  -d "https://www.digitalfraudsafe.in/invite/YOUR_TOKEN"
```

---

## 7. Phase 3 sign-off

- [ ] Postgres family data survives API restart
- [ ] FCM token registered after login (`POST /devices/fcm-token`)
- [ ] Protector receives push on critical check
- [ ] Push body does **not** contain scam message text
- [ ] Hindi locale → Hindi alert copy
- [ ] 2 pilot families complete full flow (3-F8)

Update `docs/PHASE_READINESS.md` Phase 3 table when done.
