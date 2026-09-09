# Digital Guardian — Android (Phase 2)

**Stack:** Kotlin · Jetpack Compose · MVVM · Retrofit  
**Min SDK:** 26 · **Target SDK:** 35  
**Package:** `in.digitalfraudsafe.guardian`

## Flow

1. **Onboarding** (3 screens, first launch)
2. **Login** — OTP via `POST /api/v1/auth/otp/send` and `verify`
3. **Home** — 7 check tools + digital arrest quick card + Scam Mode
4. **Check** → **Result** — risk score, DO NOT list, reporting links, share

## Setup

1. Open the `android/` folder in **Android Studio Ladybug+**
2. Let Gradle sync (wrapper is generated on first open if missing)
3. Start the backend API locally on port **5080**
4. Run on an **emulator** (default API URL is already set for emulator)

| Environment | Flavor | API |
|-------------|--------|-----|
| Emulator | `emulator` | `http://10.0.2.2:5080/api/v1/` |
| Physical device (LAN) | `lan` | `http://<DG_API_HOST>:5080/api/v1/` |
| Play Store / internal test | `production` | `https://api.digitalfraudsafe.in/api/v1/` (override `DG_API_URL`) |

Cleartext HTTP is enabled only for `emulator` and `lan` flavors.

### Play internal testing

See [docs/PLAY_INTERNAL_TESTING.md](../docs/PLAY_INTERNAL_TESTING.md).

```powershell
.\scripts\android-create-keystore.ps1   # once
.\scripts\android-bundle-play.ps1
```

## Dev login

| Field  | Value        |
|--------|--------------|
| Phone  | `9876543210` |
| OTP    | `123456`     |

(Dev OTP from `backend` `appsettings.Development.json`.)

## Check tools (home)

| Tool | Purpose |
|------|---------|
| Message | WhatsApp / SMS |
| **Gov notice** | Digital arrest, CBI, ED, RBI threats |
| Link | Suspicious URL |
| Payment | UPI before paying |
| Phone | Unknown caller |
| Screenshot | Photo of message |
| QR | Scan before paying |

## Phase 2 backlog (remaining)

- FCM push registration stub
- ~~Google Play internal testing track~~ → see `docs/PLAY_INTERNAL_TESTING.md`
- OpenAPI client regen (`scripts/generate-mobile-clients.ps1`)
- Production OTP provider (MSG91 / Twilio)
- iOS parity (deferred)

## Project layout

```text
android/app/src/main/java/in/digitalfraudsafe/guardian/
├── data/          # API, auth, repositories
├── domain/        # CheckKind, tools
├── ui/
│   ├── home/      # Home + tool grid
│   ├── scam/      # Scam Mode STOP screen
│   ├── check/     # Check flows + screenshot + QR
│   ├── result/    # Result + share + reporting
│   └── ...
└── MainActivity.kt
```
