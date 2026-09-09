# Eval Dataset README

500-case evaluation dataset for Safety Engine calibration.

## Required distribution (blueprint Section 24)

| Bucket | Count | Label |
|--------|-------|-------|
| Genuine messages | 100 | `genuine` |
| Obvious scams | 100 | `scam_obvious` |
| Sophisticated scams | 100 | `scam_sophisticated` |
| Borderline | 100 | `borderline` |
| Multilingual / Hinglish | 100 | mixed |

## File format (`cases.jsonl`)

One JSON object per line:

```json
{
  "id": "eval-001",
  "input_type": "message",
  "category_hint": "government_impersonation",
  "content": "This is CBI officer...",
  "language": "hinglish",
  "expected_risk_level": "critical",
  "expected_min_score": 80,
  "expected_signals": ["gov_impersonation", "threat_arrest"],
  "notes": "Classic digital arrest pattern"
}
```

## Metrics tracked

- **False positive:** genuine labeled as high/critical  
- **False negative:** scam labeled as low — **most dangerous**  
- **Borderline handling:** prefers "cannot confirm safe" over "safe"

## Phase 1 exit targets

- Obvious scam detection: ≥85%  
- Genuine false positive: ≤10%  
- False negative on obvious scams: <5%  
- Multilingual / Hinglish scam detection: ≥85%

## Status

- [x] 500 / 500 cases populated  
- [x] Phase 1 eval report — see `reports/phase1.md`  
- [x] **1-A5** obvious scam detection ≥85%  
- [x] **1-A6** genuine false positive ≤10%  
- [x] Borderline "too safe" ≤40%  
- [x] Sophisticated scam detection — **100%** in latest `reports/phase1.md` (informational)  
- [x] Multilingual scam detection ≥85%
