# Digital Guardian

India-first digital safety platform — *Before you trust it, check it.*

## Documentation (read in this order)

| # | Document | Purpose |
|---|----------|---------|
| 1 | [Digital_Guardian_Product_Blueprint.md](./Digital_Guardian_Product_Blueprint.md) | Vision, strategy, business model |
| 2 | [IMPLEMENTATION_PLAN.md](./IMPLEMENTATION_PLAN.md) | Phase-by-phase build plan, free tools spec |
| 3 | [docs/PRD.md](./docs/PRD.md) | **Source of truth** — screens, APIs, user stories, engine spec |
| 4 | [docs/PHASE_READINESS.md](./docs/PHASE_READINESS.md) | **Go/no-go gates** — must pass before starting each phase |
| 5 | [docs/api/openapi.yaml](./docs/api/openapi.yaml) | API contract for web, Android, iOS |

## Development rule

> **Do not start Phase N until Phase N-1 gate is signed off in `docs/PHASE_READINESS.md`.**

## Current status

| Phase | Status | Delivers |
|-------|--------|----------|
| **Phase 0** | ✅ Complete | Docs, datasets, backend/web shell — see `docs/PHASE_0_STATUS.md` |
| **Phase 1** | 🟡 Local gate nearly complete | Engine + web + docs — staging/deploy optional | See `docs/PHASE1_LOCAL_QA.md` |
| Phase 2 | ⬜ Not started | All 10 free tools + Android + iOS |
| Phase 3 | ⬜ Not started | Family protection |
| Phase 4 | ⬜ Not started | PROTECT layer |
| Phase 5 | ⬜ Not started | Subscriptions + beta launch |
| Phase 6 | ⬜ Not started | RECOVER + scale |

See [docs/PHASE_0_STATUS.md](./docs/PHASE_0_STATUS.md) for gate checklist progress.

## Quick start (local dev)

**Prerequisites:** [Docker Desktop](https://www.docker.com/products/docker-desktop/), [.NET 10 SDK](https://dotnet.microsoft.com/download), Node.js 20+

### Option A — one script (Windows)

```powershell
cd C:\DigitalGuardian
.\scripts\dev.ps1 -LaunchApps          # starts Postgres + Redis, opens API + Web windows
.\scripts\verify-local.ps1             # smoke test health, check, feedback
```

### Option B — three terminals (any OS)

```powershell
# Terminal 1 — database + cache
cd C:\DigitalGuardian
docker compose up -d postgres redis

# Terminal 2 — API (port 5080)
cd backend
dotnet run --project src/DigitalGuardian.Api

# Terminal 3 — Web (port 3000)
cd web
cp .env.local.example .env.local       # PowerShell: Copy-Item .env.local.example .env.local
npm install
npm run dev
```

### URLs

| Service | URL |
|---------|-----|
| Web | http://localhost:3000 |
| API health | http://localhost:5080/api/v1/health |
| PostgreSQL | `localhost:5433` — db `digitalguardian`, user `digitalguardian`, password `devpassword` |
| Redis | `localhost:6379` |

### Screenshot OCR (Check Screenshot tool)

```powershell
.\scripts\download-tessdata.ps1   # one-time (~4 MB)
```

Restart the API, then confirm health shows `"ocr": true`. Upload PNG/JPG on http://localhost:3000/check/screenshot — the API extracts text asynchronously and the result page polls until complete.

**Note:** Local dev uses **Tesseract** (free, offline). Production staging may use **AWS Textract** for higher accuracy on low-quality screenshots.

### Mobile API clients (Phase 2 prep)

```powershell
.\scripts\generate-mobile-clients.ps1   # requires Node.js + Java; outputs to mobile/generated/
```
```powershell
.\scripts\verify-local.ps1
# or full tool matrix:
.\backend\scripts\verify-tools.ps1
```

Health should report `storage: postgres`, `rate_limit: redis`, `database: true` when Docker infra is running.

### Troubleshooting

| Problem | Fix |
|---------|-----|
| Web says "Is the API running?" | Start API on **5080** (`dotnet run` from `backend/`) |
| `storage: memory` in health | Run `docker compose up -d postgres redis` |
| OCR not available (`ocr: false`) | Run `.\scripts\download-tessdata.ps1` and restart API |
| Port 5432 in use | We use **5433** for Docker Postgres (see `docker-compose.yml`). Stop local Postgres or keep using 5433. |
| CORS errors | Web must be on `http://localhost:3000` (see `Cors:AllowedOrigins` in API config) |
| Port 5080 in use | Run `.\scripts\stop-local.ps1 -ApiOnly` then restart the API |

## Repo structure (planned)

```text
DigitalGuardian/
├── docs/                    # PRD, phase gates, API, architecture
├── datasets/                # Scam taxonomy, eval cases
├── backend/                 # ASP.NET Core (Phase 1)
├── web/                     # Next.js free tools (Phase 1)
├── android/                 # Kotlin Compose (Phase 2)
├── ios/                     # Swift SwiftUI (Phase 2)
└── infra/                   # Terraform / AWS CDK (Phase 0)
```

## Free safety tools (10 total)

All share one Safety Engine — see IMPLEMENTATION_PLAN §2 and PRD §4.

1. Check Suspicious Message  
2. Check WhatsApp Message  
3. Check Phone Number  
4. Check URL / Link  
5. Check QR Code  
6. Check Screenshot  
7. Check Government Notice  
8. Check Investment Offer  
9. Check Job Offer  
10. Check Before Paying  

## Next actions (Phase 0)

1. Sign off PRD (`docs/PRD.md`)
2. Complete Phase 0 gate checklist (`docs/PHASE_READINESS.md`)
3. User interviews (20–30)
4. Figma wireframes for Phase 1 web tools
5. Populate eval dataset (500 cases)
6. Scaffold monorepo + AWS dev environment
