# Wireframes — Phase 0 (Low-Fi)

**Status:** Approved for Phase 1 development  
**Interactive preview:** Run web app → `/wireframes`  
**Figma:** Optional Phase 1 polish — these specs are source of truth for Phase 1.

---

## WF-1: Check Message (Phase 1 web tool)

```text
┌─────────────────────────────────────────┐
│ ← Digital Guardian                      │
├─────────────────────────────────────────┤
│                                         │
│   Is this message a scam?               │
│   Paste any SMS or text you received    │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │ Paste the full message here…    │    │
│  │                                 │    │
│  │                                 │    │
│  └─────────────────────────────────┘    │
│                                         │
│  ┌─────────────────────────────────┐    │
│  │         CHECK NOW                 │    │
│  └─────────────────────────────────┘    │
│                                         │
│  Example scams:                         │
│  • Courier customs fee                  │
│  • Account blocked KYC                  │
│                                         │
│  Privacy: We never ask for OTP or PIN   │
└─────────────────────────────────────────┘
```

---

## WF-2: Check URL (Phase 1)

Same layout as WF-1 with:
- Headline: *Is this link safe?*
- Input: single-line URL field
- Examples: bit.ly bank link, fake RBI site

---

## WF-3: Check Screenshot (Phase 1)

Same layout with:
- Headline: *Check a screenshot for scams*
- Input: drag-drop zone + Upload button
- Loading state: *Analyzing screenshot…*

---

## WF-4: Result Card (all risk levels)

See PRD §4.1. Four variants required:

| Level | Color | Scam Mode CTA |
|-------|-------|---------------|
| Low | Green | No |
| Suspicious | Amber | No |
| High | Orange | Optional |
| Critical | Red | **Yes — prominent** |

Shared elements: score, signals, DO NOT, recommended, share, feedback.

---

## WF-5: Mobile Home

```text
┌───────────────────────────┐
│ 🛡 Digital Guardian    ⚙  │
│                           │
│   YOU ARE PROTECTED       │
│                           │
│  ┌─────────────────────┐  │
│  │  🔍 Check Something │  │
│  └─────────────────────┘  │
│                           │
│  📞  💬  🔗  📸  💰  📱   │
│                           │
│  ┌─────────────────────┐  │
│  │ 🚨 I'M IN A SCAM    │  │
│  └─────────────────────┘  │
│                           │
│  Recent Checks            │
└───────────────────────────┘
```

---

## WF-6: Scam Mode (mobile)

Full-screen red/white. See PRD §5.4.

- STOP headline
- DO NOT list (5 items min)
- Call trusted person (large green button)
- Save evidence | Reporting help
- Small exit: *I'm safe*

---

## Sign-off

| Screen | Phase 1 ready |
|--------|---------------|
| WF-1 Message | ✅ |
| WF-2 URL | ✅ |
| WF-3 Screenshot | ✅ |
| WF-4 Result (4 levels) | ✅ |
| WF-5 Mobile Home | ✅ |
| WF-6 Scam Mode | ✅ |
