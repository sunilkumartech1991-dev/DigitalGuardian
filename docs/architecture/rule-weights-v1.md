# Rule Weights v1 — Initial Hypotheses

**Status:** Draft — calibrate against 500-case eval dataset in Phase 1  
**Related:** PRD §8.2 · Safety Engine pipeline

## Scoring Model

- Each detected signal adds its weight to a running total
- Cap at 100
- Reputation hit (known bad phone/domain) stacks with content signals
- Category hint activates additional rule packs (boost matching signals by 1.25×)

## Signal Weights

| Signal ID | Weight | Trigger keywords / patterns (sample) |
|-----------|--------|----------------------------------------|
| `gov_impersonation` | +25 | CBI, RBI, ED, NCB, TRAI, Income Tax, "Cyber Crime Division" |
| `threat_arrest` | +20 | arrest, warrant, case filed, FIR, court summon |
| `urgency` | +15 | within 2 hours, immediately, today only, account blocked in 24h |
| `payment_demand` | +20 | pay fine, transfer, UPI, verify payment, processing fee |
| `otp_request` | +30 | share OTP, verification code, SMS code |
| `remote_access` | +25 | AnyDesk, TeamViewer, Quick Support, share screen, install app |
| `isolation` | +15 | do not tell anyone, keep call connected, don't disconnect |
| `video_coercion` | +15 | stay on video call, camera on, Skype/Zoom investigation |
| `impossible_claim` | +10 | guaranteed returns, 100% profit, lottery winner |
| `courier_customs` | +15 | customs fee, parcel held, pay delivery charge (category: whatsapp_sms) |
| `job_fee` | +20 | registration fee, training fee, security deposit (category: job) |
| `new_recipient` | +15 | First payment to unknown VPA (category: upi_payment) |
| `reputation_phone` | +40 | Phone in reputation DB with ≥3 reports |
| `reputation_domain` | +40 | Domain flagged phishing/malware |

## Category Rule Packs

When `category_hint` is set, apply pack-specific rules first:

| Pack | Extra rules |
|------|-------------|
| `government_impersonation` | Always check gov_impersonation + threat_arrest; min floor score 40 if both hit |
| `whatsapp_sms` | courier_customs, account_blocked patterns |
| `investment` | impossible_claim, SEBI impersonation, crypto pump |
| `job` | job_fee, Telegram/WhatsApp recruiter patterns |
| `upi_payment` | new_recipient, verify_account patterns |

## Risk Level Thresholds

| Score | Level |
|-------|-------|
| 0–29 | low |
| 30–59 | suspicious |
| 60–79 | high |
| 80–100 | critical |

## LLM Invocation

| Rule score | Action |
|------------|--------|
| ≥80 | Skip LLM |
| ≤25, no reputation hit | Skip LLM; return low + caveat |
| 30–79 | Invoke LLM |
| LLM contradicts (downgrade) | Rules win — never downgrade Critical/High |

## Calibration Process (Phase 1)

1. Run all 500 eval cases through rule engine only  
2. Measure FP/FN per category  
3. Adjust weights ±5 per iteration  
4. Target: ≥85% obvious scam detection, ≤10% FP on genuine  
5. Document final weights in `rule-weights-v1-final.md`
