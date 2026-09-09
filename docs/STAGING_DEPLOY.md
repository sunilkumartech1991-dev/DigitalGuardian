# Staging deployment — api.digitalfraudsafe.in

**Full go-live guide (website + API + HTTPS):** [GO_LIVE.md](./GO_LIVE.md)

**Oracle Cloud (Option A):** [ORACLE_CLOUD_DEPLOY.md](./ORACLE_CLOUD_DEPLOY.md)

**Full implementation runbook (step-by-step as deployed):** [PRODUCTION_GO_LIVE_IMPLEMENTATION.md](./PRODUCTION_GO_LIVE_IMPLEMENTATION.md)

Play internal testers need a **public HTTPS API** (production flavor). LAN/USB builds are dev-only.

## Architecture

```text
https://api.digitalfraudsafe.in  ->  API container (:8080)
https://www.digitalfraudsafe.in    ->  Web (Next.js)
Postgres + Redis                   ->  Managed or Docker
MSG91                              ->  Real OTP SMS
```

## Option A — Docker on a VPS (recommended first staging)

### 1. Server requirements

- Ubuntu 22.04+ or similar
- Docker + Docker Compose
- Ports 80/443 (reverse proxy), 5080 internal

### 2. Clone and configure

```bash
git clone <your-repo> /opt/digitalguardian
cd /opt/digitalguardian
```

Create `/opt/digitalguardian/.env.staging`:

```env
POSTGRES_PASSWORD=<strong-password>
AUTH_JWT_SECRET=<min-32-chars-random>
MSG91_AUTH_KEY=<from-msg91-dashboard>
MSG91_TEMPLATE_ID=<otp-template-id>
CORS_ORIGINS=https://www.digitalfraudsafe.in
```

### 3. Run stack

```bash
docker compose -f docker-compose.yml -f docker-compose.staging.yml up -d --build
```

(See `docker-compose.staging.yml` — create if deploying.)

### 4. Reverse proxy (Caddy example)

```text
api.digitalfraudsafe.in {
    reverse_proxy localhost:5080
}
```

### 5. Point Android production flavor

In `android/gradle.properties`:

```properties
DG_API_URL=https://api.digitalfraudsafe.in/api/v1/
```

Rebuild and upload AAB:

```powershell
.\scripts\play-release.ps1
```

## Option B — Local staging config reference

Backend staging settings: `backend/src/DigitalGuardian.Api/appsettings.Staging.json`

Run locally with staging profile:

```powershell
cd C:\DigitalGuardian\backend
$env:ASPNETCORE_ENVIRONMENT = "Staging"
dotnet run --project src/DigitalGuardian.Api --no-launch-profile --urls http://0.0.0.0:5080
```

Set secrets via environment variables:

| Variable | Purpose |
|----------|---------|
| `ConnectionStrings__Postgres` | Database |
| `ConnectionStrings__Redis` | Rate limits + OTP |
| `Auth__JwtSecret` | JWT signing |
| `Auth__DevMode` | `false` for real OTP |
| `Msg91__AuthKey` | SMS provider |
| `Msg91__TemplateId` | OTP template |

## MSG91 OTP setup

1. Create account at [msg91.com](https://msg91.com/)
2. Create OTP / Flow template for login
3. Set keys in appsettings or env (never commit keys)
4. Set `Auth:DevMode` to `false`

## Web staging

Set in `web/.env.production`:

```env
NEXT_PUBLIC_API_URL=https://api.digitalfraudsafe.in/api/v1
NEXT_PUBLIC_SITE_URL=https://www.digitalfraudsafe.in
```

## Verify staging

```bash
curl https://api.digitalfraudsafe.in/api/v1/health
# expect: {"status":"healthy",...}

curl -X POST https://api.digitalfraudsafe.in/api/v1/auth/otp/send \
  -H "Content-Type: application/json" \
  -d '{"phone":"9876543210"}'
# expect: 204 + SMS on real phone
```

## Phase 2 gate

Staging live + Play AAB with `DG_API_URL` + real OTP = ready for **informal beta (~100 users)**.
