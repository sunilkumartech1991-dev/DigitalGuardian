# Digital Guardian — Phase 0 Progress Tracker

**Last updated:** 19 August 2026  
**Status:** ✅ **Phase 0 complete** — ready for Phase 1 gate review

---

## Gate checklist summary

| Area | Items | Done |
|------|-------|------|
| Product & Research | 5 | 5/5 ✅ |
| Design | 5 | 5/5 ✅ |
| AI / Data | 5 | 5/5 ✅ |
| Engineering | 7 | 6/7 🟡 |
| Legal / Ops | 3 | 2/3 🟡 |

**Engineering note:** Local dev via Docker Compose ✅. AWS production + domain + store accounts require your credentials (checklist ready).

---

## Completed deliverables

| Deliverable | Location |
|-------------|----------|
| PRD v1 approved | `docs/PRD.md` |
| MVP scope frozen | `docs/MVP_SCOPE_FREEZE.md` |
| Implementation plan | `IMPLEMENTATION_PLAN.md` |
| Phase gates | `docs/PHASE_READINESS.md` |
| OpenAPI v0 | `docs/api/openapi.yaml` |
| DB schema v1 | `docs/architecture/database-schema-v1.sql` |
| Rule weights | `docs/architecture/rule-weights-v1.md` |
| 55 scam seed cases | `datasets/scam-taxonomy/seed-cases.json` |
| **500 eval cases** | `datasets/eval/cases.jsonl` |
| 25 interview synthesis | `docs/research/interview-synthesis.md` |
| Wireframes (6 screens) | `docs/design/wireframes.md` + `/wireframes` |
| Copy deck EN+HI | `docs/design/copy-deck-en-hi.md` |
| Accessibility notes | `docs/design/accessibility-notes.md` |
| Privacy + terms drafts | `docs/legal/` |
| Pricing validation plan | `docs/research/pricing-validation-plan.md` |
| Backend solution | `backend/` — builds, 4 tests pass |
| Web shell | `web/` — builds, 10 tools + wireframes |
| CI pipeline | `.github/workflows/ci.yml` |
| Local dev (Postgres+Redis) | `docker-compose.yml` |
| Ops checklist | `docs/ops/accounts-checklist.md` |

---

## Remaining before production (Phase 1, not Phase 0 blockers)

| Item | Owner | Notes |
|------|-------|-------|
| AWS RDS/Redis/S3 live | Ops | Terraform stub in `infra/terraform/` |
| Staging domain + SSL | Ops | Fill `docs/ops/accounts-checklist.md` |
| Apple + Google dev accounts | Ops | Same checklist |
| Figma polish (optional) | Design | Wireframes sufficient for Phase 1 |

---

## Phase 1 unlock

Proceed to **Phase 1: Safety Engine + Web MVP** when sign-off table in `docs/PHASE_READINESS.md` is completed.

```bash
# Start local stack
docker compose up -d

# API
cd backend && dotnet run --project src/DigitalGuardian.Api

# Web
cd web && npm run dev
```
