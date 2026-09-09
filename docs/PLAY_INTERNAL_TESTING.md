# Google Play — Internal testing (Step 2)

Ship a signed **AAB** to the **Internal testing** track so testers install via Play (not sideload).

**Package:** `in.digitalfraudsafe.guardian`  
**Build variant for Play:** `productionRelease` (HTTPS API, no cleartext HTTP)

---

## 1. One-time: upload keystore

Google Play requires a signed release. Use our upload key; Google manages the app signing key.

```powershell
cd C:\DigitalGuardian
.\scripts\android-create-keystore.ps1
```

This creates (gitignored):

- `android/keystore/upload.jks`
- `android/keystore.properties`

**Back up the `.jks` file and passwords** — you need them for every future release.

Non-interactive (CI):

```powershell
$env:DG_KEYSTORE_PASSWORD = "your-secure-password"
$env:DG_KEY_PASSWORD = "your-secure-password"
.\scripts\android-create-keystore.ps1
```

---

## 2. Build the AAB

```powershell
cd C:\DigitalGuardian
.\scripts\android-bundle-play.ps1
```

Output:

```text
android/app/build/outputs/bundle/productionRelease/app-production-release.aab
```

Manual Gradle:

```powershell
cd C:\DigitalGuardian\android
.\gradlew.bat bundleProductionRelease
```

### API URL

Production builds use the **live API** by default:

`https://api.digitalfraudsafe.in/api/v1/`

Set in `android/gradle.properties`:

```properties
DG_API_URL=https://api.digitalfraudsafe.in/api/v1/
```

Quick build (APK for phone or AAB for Play):

```powershell
cd C:\DigitalGuardian
.\scripts\android-build-production.ps1              # release APK
.\scripts\android-build-production.ps1 -Debug       # debug APK, same live API
.\scripts\android-build-production.ps1 -PlayAab     # Play Store AAB
```

Rebuild after changing `DG_API_URL`.

---

## 3. Create the app in Play Console

1. Open [Google Play Console](https://play.google.com/console)
2. **Create app**
   - App name: **Digital Guardian**
   - Default language: English (India)
   - App or game: **App**
   - Free or paid: **Free**
3. Complete **Dashboard** setup tasks (can finish incrementally):
   - **App access** — all functionality available without special access (login is normal)
   - **Ads** — No
   - **Content rating** — questionnaire (utility / no sensitive content)
   - **Target audience** — 18+ recommended (financial scam context)
   - **News app** — No
   - **COVID-19** — No
   - **Data safety** — describe phone number + check content sent to API (see privacy policy)
   - **Privacy policy URL:** `https://www.digitalfraudsafe.in/privacy`
   - **Store listing** — short description, screenshots (phone), feature graphic (1024×500), app icon 512×512

You can upload to **Internal testing** before the store listing is fully approved for production.

---

## 4. Upload to Internal testing

1. Play Console → **Testing** → **Internal testing**
2. **Create new release**
3. **Upload** `app-production-release.aab`
4. Release name: e.g. `0.2.2 (3)` — match `versionName` / `versionCode` in `app/build.gradle.kts`
5. Release notes (testers see this):

   ```text
   Phase 2 internal build — scam checks, Scam Mode, gov notice / digital arrest tool.
   Login: your phone number + OTP from SMS (dev/staging may use test OTP).
   ```

6. **Review release** → **Start rollout to Internal testing**

First upload may prompt **Play App Signing** — choose **Google manages app signing** (recommended). Upload the same `upload.jks` certificate if asked, or let Google generate.

---

## 5. Add testers

1. **Internal testing** → **Testers** tab
2. Create email list (e.g. `core-team`) — up to 100 testers on internal track
3. Add Gmail addresses of testers
4. Copy the **opt-in link** and send to testers

Testers must:

- Open the opt-in link on Android
- Accept invitation
- Install from Play Store (shows as “Internal test”)

---

## 6. Verify on a tester device

| Check | Expected |
|-------|----------|
| Install from Play | App installs without sideload |
| Login | OTP flow works against staging/production API |
| Home | 7 tools + digital arrest card |
| Gov notice check | Returns risk result |
| Scam Mode | STOP screen + 1930 / cybercrime links |
| Profile | Quota shows X / 10 checks |

---

## Troubleshooting

| Issue | Fix |
|-------|-----|
| `Missing keystore.properties` | Run `android-create-keystore.ps1` |
| Upload rejected: version code | Bump `versionCode` in `app/build.gradle.kts`, rebuild AAB |
| App can’t reach API | Set `DG_API_URL` to live HTTPS staging; LAN builds are not for Play |
| Login fails on Play build | Staging API + real/dev OTP must match backend config |
| `INSTALL_FAILED_UPDATE_INCOMPATIBLE` | Uninstall sideloaded debug APK first |

---

## Gate item

Completing internal track upload + ≥1 tester install satisfies **2-AND6** (Play internal track).

Crash-free 7-day dogfood (**2-AND7**) is **Step 3** (Firebase Crashlytics).
