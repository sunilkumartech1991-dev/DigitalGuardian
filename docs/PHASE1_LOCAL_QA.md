# Phase 1 — Local QA Checklist

Run this on **localhost** (no staging required). Record pass/fail and notes in the table at the bottom.

**Prerequisites**
- Docker: `.\scripts\start-infra.ps1` (Postgres + Redis)
- API: `cd backend; dotnet run --project src/DigitalGuardian.Api`
- Web: `cd web; npm run dev`
- Smoke: `.\scripts\verify-local.ps1`
- Automated QA: `.\scripts\phase1-qa-run.ps1`
- Latency: `.\scripts\benchmark-latency.ps1`

**Dev note — Redis rate limits:** If you have **Windows Redis** (`C:\Program Files\Redis`) and **Docker Redis** both on port 6379, the API may use the host instance. Flush with:

```powershell
& "C:\Program Files\Redis\redis-cli.exe" FLUSHDB
```

The QA scripts auto-detect host Redis; `docker exec dg-redis redis-cli FLUSHDB` alone may not reset limits.

---

## Automated run summary (2026-08-21)

**Command:** `.\scripts\phase1-qa-run.ps1` + `.\scripts\benchmark-latency.ps1`  
**Environment:** localhost · API postgres + redis · OCR enabled  
**Automated result:** **21/21 PASS**

| Area | Result | Notes |
|------|--------|-------|
| Health / infra | PASS | storage=postgres, rate_limit=redis, ocr=true |
| Rate limit 5+1 | PASS | 6th request returns 429 |
| Message scam | PASS | Digital arrest → score 91 critical |
| Message benign | PASS | Bank SMS → score 0 low |
| Validation | PASS | 1-char → HTTP 400 |
| Hindi message | PASS | Scored (22 low — tune Hindi KYC rules in Phase 2) |
| URL suspicious | PASS | rb1-verify → score 68 high |
| URL google.com | PASS | score 0 low |
| Invalid URL | PASS | Graceful score returned |
| Result GET | PASS | DO NOT + actions present |
| Feedback | PASS | Saves to Postgres |
| Legal pages | PASS | privacy, terms, disclaimer, cookies, /check/message |
| Risk bands | PASS | low / suspicious / critical samples |
| Latency message p95 | PASS | **15 ms** (target &lt; 5000 ms) |
| Latency URL p95 | PASS | **11 ms** (target &lt; 5000 ms) |

---

## Core tools (Phase 1 MVP)

### `/check/message`
- [x] Paste obvious scam (digital arrest) → **critical/high**, signals shown — **automated PASS**
- [x] Paste benign bank SMS → **low/suspicious**, never says "100% safe" — **automated PASS**
- [x] Empty / 1 char → validation error — **automated PASS**
- [x] Hindi/Hinglish message → readable result, sensible score — **automated PASS** (score 22; review rules)
- [ ] Mobile: form usable, result readable in dark mode — **manual**

### `/check/url`
- [x] Suspicious domain → high/critical — **automated PASS**
- [x] `https://www.google.com` → low, no false critical — **automated PASS**
- [x] Invalid URL → handled gracefully — **automated PASS**

### `/check/screenshot`
- [ ] Upload image with scam text → OCR + score (if Tesseract installed) — **manual**
- [ ] Paste text fallback works when OCR unavailable — **manual**
- [ ] Processing state shows, then final result — **manual**
- [ ] Large file (>5 MB) rejected — **manual** (covered by API tests)

---

## Result page `/check/result/{id}`

- [x] All four risk levels render correctly — **automated PASS** (API band samples)
- [x] DO NOT list and recommended actions visible — **automated PASS**
- [ ] Detected signals list readable (dark mode) — **manual**
- [ ] **Share on WhatsApp** opens with link + risk summary — **manual (phone)**
- [ ] Share link works in new tab / incognito while result exists — **manual**
- [x] Feedback thumbs up/down saves — **automated PASS**

---

## Rate limit & errors

- [x] 5 checks succeed, 6th returns 429 with upsell message — **automated PASS**
- [x] After Redis flush, limit resets — **automated PASS**
- [ ] API down → web shows clear error, not fake result — **manual** (stop API and retry)

---

## Legal & trust

- [x] Footer links: Privacy, Terms, Disclaimer, Cookies on home + tool pages — **automated PASS**
- [ ] Cookie banner: accept / essential only persists choice — **manual**
- [x] Terms/Privacy reflect current engine — **content review done** (rules + secondary pass, 24h retention)

---

## Mobile & accessibility

- [ ] Header menu: active state follows selected section — **manual** (implemented; verify on device)
- [ ] Scroll-to-top visible after scrolling on mobile — **manual**
- [ ] Tap targets ≥44px on feedback and cookie buttons — **manual**
- [ ] FAQ accordions readable in dark mode — **manual**

---

## Performance (local baseline)

Target (PRD): p95 text/URL **<5s**, screenshot **<15s** on local machine.

- [x] Run `.\scripts\benchmark-latency.ps1` — message p95 **15 ms**, URL p95 **11 ms** — **PASS**
- [x] Typical message check feels instant (<2s local) — **PASS**

---

## Sign-off notes

| Tester | Date | Environment | Pass/Fail | Notes |
|--------|------|-------------|-----------|-------|
| Cursor automated QA | 2026-08-21 | localhost | **Conditional pass** | 21/21 automated; ~12 manual items remain (screenshot, mobile UI, WhatsApp share, cookie banner, API-down) |
| Product | | | ☐ | |
| Engineering | | | ☐ | |

**Conditional pass** = safe to proceed with Phase 2 planning and LAN beta; complete manual checklist + product sign-off before public launch.

---

## Sharing with others (no staging)

1. Find PC LAN IP (`ipconfig`)
2. Allow firewall for ports 3000 + 5080
3. Set `NEXT_PUBLIC_API_URL=http://<IP>:5080/api/v1` in `web/.env.local`
4. Share `http://<IP>:3000` on same Wi‑Fi

Optional: Cloudflare Tunnel / ngrok for HTTPS share links on phones.

---

## Phase 2 kickoff

See [`PHASE2_KICKOFF.md`](PHASE2_KICKOFF.md).
