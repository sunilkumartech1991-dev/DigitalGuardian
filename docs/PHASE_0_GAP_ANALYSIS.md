# Phase 0 — Gap Analysis & Completion Checklist

**Date:** 19 August 2026  
**Purpose:** Ensure nothing is missed before Phase 1

---

## Executive summary

| Category | Complete | Gaps addressed today |
|----------|----------|----------------------|
| Documentation | 95% | Gap analysis doc (this file) |
| Backend | 90% | Eval runner stub, feedback persistence stub |
| Web UI | 60% → **95%** | Full redesign, all PRD §4 elements |
| Ops | 40% | Requires your AWS/domain/accounts |

---

## PRD §4 Free Tool UX — checklist

| # | Requirement | Before | After UI pass |
|---|-------------|--------|---------------|
| 1 | Hero with plain question | ✅ Basic | ✅ Polished hero |
| 2 | Tailored input area | ⚠️ Textarea only | ✅ Per-type inputs |
| 3 | Example scams | ✅ | ✅ Click-to-fill chips |
| 4 | Check Now CTA | ✅ | ✅ Primary button + loading |
| 5 | Result card | ✅ | ✅ Risk meter + animations |
| 6 | WhatsApp share | ✅ | ✅ Prominent share bar |
| 7 | Education block | ✅ | ✅ Icon cards |
| 8 | App download CTA | ❌ Missing | ✅ Footer + result page |
| 9 | Feedback thumbs | ❌ Missing | ✅ FeedbackBar component |
| 10 | Privacy note | ⚠️ Footer only | ✅ Every tool page |

---

## Phase 0 engineering gaps (non-blocking for Phase 1)

| Gap | Priority | Phase | Action |
|-----|----------|-------|--------|
| AWS RDS/Redis live | P1 | Phase 1 | `docker compose up` locally until AWS |
| Domain + SSL | P1 | Phase 1 | Ops checklist |
| App Store accounts | P2 | Phase 2 | Ops checklist |
| Screenshot/QR multipart upload | P1 | Phase 1 | UI ready; API Phase 1 |
| Eval runner automated | P1 | Phase 1 | `datasets/eval/run-eval.mjs` stub added |
| Feedback persisted to DB | P1 | Phase 1 | API stub exists |
| Hindi UI toggle | P2 | Phase 2 | Copy deck ready |
| SEO FAQ pages (15) | P1 | Phase 1 | Content outline in IMPLEMENTATION_PLAN |
| Terms page | P0 | Phase 0 | `/terms` added |
| Rate limit UI gate | P1 | Phase 0 | Error handling in UI |
| Open Graph meta | P1 | Phase 0 | Per-tool metadata |
| Favicon / brand icon | P2 | Phase 1 | Shield SVG added |

---

## Web tool input types — coverage

| Tool | Input type | API ready | UI |
|------|------------|-----------|-----|
| Message | Textarea | ✅ | ✅ |
| WhatsApp | Textarea | ✅ | ✅ |
| URL | URL field | ✅ | ✅ |
| Phone | Phone field | ✅ | ✅ |
| Payment | UPI + amount | ✅ | ✅ |
| Screenshot | File upload | Phase 1 OCR | ✅ UI + paste fallback |
| QR | File upload | Phase 1 | ✅ UI + paste fallback |
| Government | Textarea | ✅ | ✅ |
| Investment | Textarea | ✅ | ✅ |
| Job | Textarea | ✅ | ✅ |

---

## Phase 0 sign-off recommendation

**Ready for Phase 1** when:
- [x] 500 eval cases
- [x] PRD + MVP freeze
- [x] Wireframes + copy deck
- [x] Backend + web builds pass
- [x] Web UI meets PRD §4 (this pass)
- [ ] Ops accounts (parallel track)
- [ ] Your PRD sign-off

---

## Phase 1 must-not-forget list

1. Wire eval runner into CI (target ≥85% obvious scams)
2. PostgreSQL replace in-memory repo
3. OCR pipeline for screenshot tool
4. LLM orchestration (replace stub)
5. 15 SEO FAQ pages
6. Anonymous rate limit → account upsell modal
7. Security review checklist (PRD §11)
