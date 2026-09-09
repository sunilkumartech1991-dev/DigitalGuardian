# Phase 1 — Safety Engine Eval Report

**Generated:** 2026-09-06 16:06 UTC  
**Engine:** `SafetyEngineService` + `RuleEngine` + `ReputationEngineService` + heuristic AI (30–70 band)  
**Dataset:** `C:/DigitalGuardian/datasets/eval/cases.jsonl`  
**Total cases:** 500

## Phase 1 gate results

| Gate | Target | Result | Status |
|------|--------|--------|--------|
| 1-A5 Obvious scam detection | ≥85% | **100.0%** (100/100) | PASS |
| 1-A6 Genuine false positive | ≤10% | **0.0%** (0/100) | PASS |
| Obvious false negative | <5% | **0.0%** (0/100) | PASS |
| Borderline "too safe" (low, score &lt;25) | ≤40% (heuristic) | **0.0%** (0/100) | PASS |
| Sophisticated scam detection (informational) | — | **100.0%** (100/100) | INFO |
| Multilingual scam detection | ≥85% | **100.0%** (97/97) | PASS |

## Dataset distribution

| Bucket | Count |
|--------|------:|
| `borderline` | 100 |
| `genuine` | 100 |
| `multilingual` | 100 |
| `scam_obvious` | 100 |
| `scam_sophisticated` | 100 |

## Methodology

- **Obvious scam detected** if risk level is `high`/`critical`, or score ≥ case `expected_min_score`, or (expected high/critical and score ≥ 60).
- **Genuine false positive** if a `genuine` case is scored `high` or `critical`.
- **Obvious false negative** if a `scam_obvious` case is not detected.
- **Borderline too safe** if `borderline` bucket returns `low` with score &lt; 25 (should prefer cautious / suspicious wording).
- Reproduce: `dotnet test backend/DigitalGuardian.slnx --filter EvalDataset`

## Notes

- OCR / screenshot upload is not included in this offline eval (text-only cases).
- Reputation engine uses embedded seed lists (Postgres optional for production refresh).
- AI orchestration invokes heuristic secondary analysis when rule score is in the 30–70 band.
- Local OCR uses Tesseract (`scripts/download-tessdata.ps1`); production may use AWS Textract.

## Sign-off

| Role | Reviewer | Date | Approved |
|------|----------|------|----------|
| AI/ML | | | ☐ |
| Engineering | | | ☐ |
| Product | | | ☐ |
