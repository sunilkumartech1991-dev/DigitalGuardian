# Accessibility Guidelines — Users 50+

**Phase 0 deliverable:** Design requirements for parents/senior users  
**Applies to:** Web free tools, Android, iOS

---

## Typography

| Element | Minimum size | Notes |
|---------|--------------|-------|
| Body text | 16px / 16sp | Never below 14px |
| Headlines | 24px+ | Clear hierarchy |
| Scam Mode / STOP | 20px+ bold | Readable under stress |
| Button labels | 16px+ | Full words, not icons alone |

**Font:** System fonts (Segoe UI, Roboto, SF Pro) — high legibility.

---

## Color & contrast

- WCAG 2.1 AA minimum (4.5:1 body text)
- Risk levels use **color + text label** (not color alone)
  - Low: green + "Low Risk"
  - Suspicious: amber + "Suspicious"
  - High: orange + "High Risk"
  - Critical: red + "Critical Risk"
- Scam Mode: high contrast (dark text on light red/white)

---

## Interaction

| Rule | Rationale |
|------|-----------|
| Primary action one per screen | Reduces confusion |
| Touch targets ≥ 48×48 dp/pt | Motor precision |
| Scam Mode in ≤ 2 taps from home | Emergency access |
| No nested menus for check flow | Linear: paste → check → result |
| Confirm before leaving Scam Mode | Prevent accidental dismiss |

---

## Language

- Short sentences (≤ 15 words where possible)
- Avoid jargon: use "money transfer" not "transaction initiation"
- Hindi + Hinglish for core flows (Phase 2)
- DO NOT list uses ❌ + plain language

---

## Voice & screen readers

- All icons have `aria-label`
- Result card reads: level → score → top 3 signals → first DO NOT
- Scam Mode: focus trap with clear exit

---

## Stress-state design (Scam Mode)

Users may be on active scam call:
- No animations that delay content
- Static STOP message works **offline**
- Phone dial trusted contact = native `tel:` link
- No login required to open Scam Mode

---

## Web-specific

- Zoom to 200% without horizontal scroll
- Form fields large with visible labels (not placeholder-only)
- File upload: drag-drop + large "Upload" button

---

## Testing checklist (Phase 2)

- [ ] Test with 3 users aged 55+
- [ ] VoiceOver (iOS) + TalkBack (Android) walkthrough
- [ ] 200% browser zoom on all tool pages
- [ ] Scam Mode usable with one hand
