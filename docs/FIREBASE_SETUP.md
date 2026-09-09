# Firebase + Crashlytics setup for Android dogfood (gate 2-AND7)
# Prerequisite: Google Play app created with package in.digitalfraudsafe.guardian

## 1. Create Firebase project

1. Open [Firebase Console](https://console.firebase.google.com/)
2. **Add project** (e.g. `digital-guardian-prod`)
3. Disable Google Analytics if you want minimal setup (optional)

## 2. Add Android app

1. Firebase project -> **Add app** -> Android
2. **Package name:** `in.digitalfraudsafe.guardian` (must match exactly)
3. **App nickname:** Digital Guardian
4. **Debug signing SHA-1** (optional for now; add release SHA-1 for production):

```powershell
cd C:\DigitalGuardian
$keytool -list -v -keystore android\keystore\upload.jks -alias upload
# Copy SHA-1 into Firebase Console -> Project settings -> Your apps
```

5. Download **`google-services.json`**
6. Copy to:

```text
android/app/google-services.json
```

(Do not commit — already in `.gitignore` pattern via secrets; keep backup secure.)

## 3. Enable Crashlytics

1. Firebase Console -> **Build** -> **Crashlytics**
2. Click **Enable Crashlytics**
3. Follow wizard (SDK already in project)

## 4. Rebuild Play AAB

```powershell
cd C:\DigitalGuardian
.\scripts\play-release.ps1
```

Upload the **new** AAB to **Internal testing** (same track, new release).

Verify logcat on device shows `Firebase enabled` / no "Firebase disabled" message.

## 5. FCM family alerts (Phase 3)

### Android app

- App registers FCM token with `POST /api/v1/devices/fcm-token` after login
- Family high-risk checks trigger push to protector devices
- Notification channel: `family_alerts`
- Deep link scheme for dev invites: `digitalguardian://invite/{token}`

### Backend (real push)

1. Firebase Console -> Project settings -> **Service accounts**
2. **Generate new private key** -> save as `backend/secrets/firebase-service-account.json` (do not commit)
3. Add to `appsettings.Development.json` or environment:

```json
"Firebase": {
  "ProjectId": "your-firebase-project-id",
  "CredentialsPath": "secrets/firebase-service-account.json"
}
```

4. Restart API — logs should show `Firebase Admin initialized for FCM`
5. Without credentials, API logs `FCM push (dev):` instead (safe for local work)

### Test family alert end-to-end

```powershell
.\scripts\phase3-family-qa-run.ps1
# Log in protector on phone (registers FCM token)
# Run high-risk check on protected account
# Protector should get a notification
```

### Test invite deep link

```powershell
adb shell am start -a android.intent.action.VIEW -d "digitalguardian://invite/YOUR_TOKEN"
```

## 6. Dogfood gate (2-AND7)

| Metric | Target |
|--------|--------|
| Crash-free users | >= 99% |
| Window | 7 consecutive days |
| Track | Internal testing testers |

1. Add **5+ testers** on internal track
2. Ask them to use app daily for 1 week
3. Firebase Console -> Crashlytics -> monitor crash-free rate
4. Fix any crashes -> upload new AAB -> increment `versionCode`

## 7. Force test crash (optional)

Temporarily add a debug-only button or run from Android Studio:

```kotlin
FirebaseCrashlytics.getInstance().log("Dogfood test crash")
throw RuntimeException("Crashlytics test")
```

Confirm crash appears in Firebase within ~5 minutes, then remove test code.

## Troubleshooting

| Issue | Fix |
|-------|-----|
| Build says Firebase disabled | Add `google-services.json`, rebuild |
| No crashes in console | Wait 5–15 min; ensure Play build has Firebase enabled |
| SHA-1 mismatch | Add upload keystore SHA-1 in Firebase app settings |

## After dogfood passes

- Mark **2-AND7** in `docs/PHASE_READINESS.md`
- Proceed to staging API + MSG91 for wider beta
