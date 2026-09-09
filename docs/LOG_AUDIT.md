# Log Audit — Phase 1 (1-E4)

**Date:** 2026-08-20  
**Scope:** `DigitalGuardian.Api` and `DigitalGuardian.Infrastructure`

## Summary

**Pass:** The API does not log raw check content (messages, URLs, UPI IDs, phone numbers) in application code paths reviewed for Phase 1.

## What may appear in logs

| Source | Data logged | PII risk |
|--------|-------------|----------|
| ASP.NET Core default request logging (if enabled at host) | HTTP method, path, status | Low — paths are `/api/v1/public/checks`, not body |
| `CheckRetentionHostedService` | Count of deleted rows | None |
| `TesseractOcrService` | OCR availability warnings | None |
| Exception handler | Exception type/message | Must not include user content — none thrown with content in message |

## What is intentionally not logged

- `CheckRequest.Content` (message text, URLs, phone)
- `PaymentContext` details
- Full `CheckResult` JSON
- Raw client IP (stored as hash in DB only)

## Storage vs logs

- **Postgres `checks` table:** stores result JSON and content hash for share links (24h anonymous retention).
- **In-memory fallback:** holds full results until process restart — still not written to logs.

## Recommendations before production

1. Set ASP.NET Core log level to Warning for Microsoft.AspNetCore in production.
2. Disable request body logging in reverse proxy / APM tools.
3. Redact any future structured logs — use `check_id` only, never `content`.

## Reviewer

| Role | Name | Date |
|------|------|------|
| Engineering | | |
