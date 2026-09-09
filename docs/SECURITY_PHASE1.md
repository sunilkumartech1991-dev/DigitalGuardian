# Phase 1 — Security Self-Review

Local review checklist aligned with PRD §11 (Non-Functional Requirements).  
Complete before formal sign-off; staging/TLS items marked **deploy**.

---

## Authentication & access

| Item | Status | Notes |
|------|--------|-------|
| Public checks require no login | ✅ | Anonymous by design |
| No admin endpoints exposed without auth | ✅ | Phase 1 API is public checks + health |
| CORS restricted to configured origins | ✅ | `Cors:AllowedOrigins` in API config |
| Rate limit 5/day/IP for anonymous | ✅ | Redis or in-memory |

---

## Data handling

| Item | Status | Notes |
|------|--------|-------|
| Never collect OTP/PIN/passwords in forms | ✅ | UI + FAQ + legal pages |
| Check content not sold or used for ads | ✅ | Privacy Policy |
| Postgres stores content **hash** + result JSON | ✅ | `PostgresCheckRepository` |
| Anonymous results expire **24h** | ✅ | `expires_at` + retention service |
| Expired results not returned via GET | ✅ | `expires_at > NOW()` filter |
| IP logged as **hash** for rate limits | ✅ | `ContentHasher.HashString(clientKey)` |
| Raw message content **not** written to API logs | ✅ | See `docs/LOG_AUDIT.md` |

---

## Input validation

| Item | Status | Notes |
|------|--------|-------|
| Minimum content length enforced | ✅ | ≥3 chars for text |
| Screenshot upload max 5 MB | ✅ | `Program.cs` |
| Image MIME type checked | ✅ | `image/*` only |
| Invalid JSON → 400 | ✅ | API tests |
| Rate limit → 429 | ✅ | Verified locally |

---

## Transport & infrastructure

| Item | Status | Notes |
|------|--------|-------|
| TLS 1.3 in production | **deploy** | localhost HTTP OK for dev |
| Encryption at rest (DB/disk) | **deploy** | Enable on cloud Postgres |
| Secrets not in git | ⚠️ | Use env vars / user secrets for connection strings |

---

## Application security

| Item | Status | Notes |
|------|--------|-------|
| ProblemDetails for errors (no stack traces to client) | ✅ | `UseExceptionHandler` |
| Share links are unguessable UUIDs | ✅ | Check IDs |
| Cookie consent before non-essential tracking | ✅ | Analytics not enabled |
| Dependency scan | ☐ | Run `dotnet list package --vulnerable` periodically |

---

## OWASP-style quick pass

| Risk | Mitigation |
|------|------------|
| Injection | Parameterized SQL (Npgsql); no raw content in queries |
| Broken auth | N/A Phase 1 (no accounts) |
| Sensitive data exposure | Hash IPs; 24h retention; no PII in logs |
| XSS | React escaping; user paste displayed in result context only |
| CSRF | Public read-only checks; POST checks are idempotent per submission |
| Security misconfiguration | CORS + rate limits; review before deploy |

---

## Reviewer sign-off

| Role | Name | Date | Approved |
|------|------|------|----------|
| Engineering | | | ☐ |
| Security | | | ☐ |
