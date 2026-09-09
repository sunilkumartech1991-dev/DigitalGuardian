# Ops Checklist — Accounts & Infrastructure

**Phase 0:** Record account IDs when provisioned. Do not commit secrets.

---

## Apple Developer Program

| Field | Value |
|-------|-------|
| Status | ☐ Not created / ☐ Pending / ☐ Active |
| Team ID | _________________ |
| Bundle ID (planned) | `in.digitalguardian.app` |
| Created date | _________________ |

**URL:** https://developer.apple.com/programs/

---

## Google Play Console

| Field | Value |
|-------|-------|
| Status | ☐ Not created / ☐ Pending / ☐ Active |
| Developer account email | _________________ |
| Package name (planned) | `in.digitalguardian.app` |
| Created date | _________________ |

**URL:** https://play.google.com/console/

---

## Domain & SSL

| Field | Value |
|-------|-------|
| Domain | `digitalguardian.in` (or chosen) |
| Registrar | _________________ |
| Staging URL | `https://staging.digitalguardian.in` |
| API staging | `https://api-staging.digitalguardian.in` |
| SSL provider | AWS ACM / Cloudflare |
| Status | ☐ Pending / ☐ Active |

---

## AWS (Phase 1 production path)

| Resource | Status | Notes |
|----------|--------|-------|
| AWS account | ☐ | ap-south-1 (Mumbai) |
| RDS PostgreSQL | ☐ | See `infra/terraform/` |
| ElastiCache Redis | ☐ | |
| S3 bucket | ☐ | Screenshots |
| Secrets Manager | ☐ | DB + AI keys |
| ECS / Lambda | ☐ | API hosting |

**Local dev substitute (Phase 0):** `docker compose up -d` — Postgres + Redis on localhost.

---

## Connection strings (local dev only)

```text
Database: Host=localhost;Port=5432;Database=digitalguardian;Username=digitalguardian;Password=devpassword
Redis:    localhost:6379
```

Store production values in AWS Secrets Manager only.
