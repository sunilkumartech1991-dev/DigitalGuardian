# Go live — digitalfraudsafe.in

Ship the **website**, **API**, and **HTTPS** on your domain. This matches Phase 2 staging gates and unblocks Play internal testers.

**Target URLs**

| Service | URL |
|---------|-----|
| Website | https://www.digitalfraudsafe.in |
| Apex redirect | https://digitalfraudsafe.in → www |
| API | https://api.digitalfraudsafe.in |

---

## What you need

1. **VPS** — Ubuntu 22.04+, 2 GB RAM minimum (4 GB recommended for Docker builds)
2. **Domain DNS** — access to your registrar for `digitalfraudsafe.in`
3. **MSG91 account** — for real OTP SMS (can launch read-only tools first with `Auth__DevMode=true` temporarily)
4. **Project on the server** — git clone, rsync, or Cursor Share backup

---

## Step 1 — DNS records

At your domain registrar, add **A records** pointing to your VPS public IP (e.g. `203.0.113.50`):

| Host / name | Type | Value |
|-------------|------|-------|
| `@` (apex) | A | `<VPS-IP>` |
| `www` | A | `<VPS-IP>` |
| `api` | A | `<VPS-IP>` |

Wait 5–30 minutes, then verify:

```bash
dig +short digitalfraudsafe.in
dig +short www.digitalfraudsafe.in
dig +short api.digitalfraudsafe.in
```

All three should return your VPS IP.

---

## Step 2 — Server setup (one time)

SSH into the VPS:

```bash
sudo apt update && sudo apt install -y docker.io docker-compose-v2 git
sudo usermod -aG docker $USER
# log out and back in so docker group applies
```

Copy the project to `/opt/digitalguardian` (git clone, scp, or rsync from your PC).

---

## Step 3 — Secrets file

On the server:

```bash
cd /opt/digitalguardian
cp .env.staging.example .env.staging
nano .env.staging
```

Set at minimum:

```env
POSTGRES_PASSWORD=<strong-random-password>
AUTH_JWT_SECRET=<at-least-32-random-characters>
MSG91_AUTH_KEY=<from-msg91-dashboard>
MSG91_TEMPLATE_ID=<otp-template-id>
```

**Launch without SMS first (smoke test only):** edit `docker-compose.staging.yml` and set `Auth__DevMode: "true"` under `api.environment`, then switch back before public beta.

---

## Step 4 — Deploy stack

```bash
cd /opt/digitalguardian
docker compose -f docker-compose.yml -f docker-compose.staging.yml --env-file .env.staging up -d --build
```

First build takes 10–20 minutes. Caddy will request Let's Encrypt certificates once DNS resolves.

Check containers:

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml ps
docker logs dg-caddy --tail 30
```

---

## Step 5 — Verify

```bash
curl -s https://api.digitalfraudsafe.in/api/v1/health | jq
# expect: {"status":"healthy","phase":"2",...}

curl -sI https://www.digitalfraudsafe.in | head -5
# expect: HTTP/2 200
```

In a browser:

1. Open https://www.digitalfraudsafe.in — home page loads
2. Run a **Message** check — result page with share link
3. Open https://www.digitalfraudsafe.in/login — OTP flow (needs MSG91 if DevMode off)

---

## Step 6 — Android + Play (after API is live)

In `android/gradle.properties` on your dev machine:

```properties
DG_API_URL=https://api.digitalfraudsafe.in/api/v1/
```

Rebuild and upload:

```powershell
cd C:\DigitalGuardian
.\scripts\play-release.ps1
```

Upload the AAB to Play Console → Internal testing.

---

## Alternative — website only on Vercel

If you prefer managed hosting for the Next.js site:

1. Push `web/` to GitHub
2. Import project in [Vercel](https://vercel.com)
3. Set environment variables:
   - `NEXT_PUBLIC_API_URL` = `https://api.digitalfraudsafe.in/api/v1`
   - `NEXT_PUBLIC_SITE_URL` = `https://www.digitalfraudsafe.in`
4. Add custom domain `www.digitalfraudsafe.in` in Vercel
5. Point DNS `www` CNAME to `cname.vercel-dns.com` (Vercel shows exact value)
6. Keep API on VPS with `api` A record only

The Docker + Caddy path above is simpler when API and web share one server.

---

## Troubleshooting

| Problem | Fix |
|---------|-----|
| Caddy certificate error | DNS not propagated; wait and `docker restart dg-caddy` |
| Website loads, checks fail | API down or CORS — check `docker logs dg-api` |
| OTP never arrives | MSG91 keys wrong or template not approved |
| 502 on www | `docker logs dg-web` — rebuild web image |
| Port 80/443 in use | Stop nginx/apache: `sudo systemctl stop nginx` |

---

## Local preflight (Windows)

Before deploying, verify builds locally:

```powershell
cd C:\DigitalGuardian
.\scripts\phase2-qa-run.ps1
.\scripts\go-live-preflight.ps1
```

---

## Phase 2 gate

When all of these are true, Phase 2 operational close-out is unblocked:

- [ ] https://www.digitalfraudsafe.in live
- [ ] https://api.digitalfraudsafe.in/health healthy
- [ ] Play AAB with `DG_API_URL` pointing to staging API
- [ ] Firebase `google-services.json` + 7-day Crashlytics dogfood
- [ ] Sign-off in `docs/PHASE_READINESS.md`
