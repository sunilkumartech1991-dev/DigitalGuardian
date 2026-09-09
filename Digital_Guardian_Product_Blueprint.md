# Digital Guardian — Product Blueprint & Execution Plan

**Status:** Initial Product Definition  
**Target:** India-first consumer digital safety platform  
**Platform:** Android first, iOS second  
**Business Model:** Freemium + Family Subscription + B2B2C  
**Working Product Name:** Digital Guardian

---

## 1. Vision

### Product promise

> **Before you trust it, check it.**

Digital Guardian is intended to become an India-first digital safety platform that helps people identify and respond to:

- Scam calls
- Video-call scams
- WhatsApp/SMS scams
- Fake government/police/CBI/RBI impersonation
- UPI/payment scams
- Investment scams
- Job scams
- Remote-access scams
- Malicious links
- Suspicious documents and notices
- Other social-engineering attacks

The long-term vision is not simply a "scam detector".

It is:

> **A personal digital safety layer for individuals and families.**

---

# 2. Why This Product

The core problem is not lack of information. People often receive a suspicious call/message while they are under pressure and need an immediate answer:

> "Is this real?"

> "What should I do?"

> "Should I transfer the money?"

> "Should I continue this video call?"

> "Should I give them my OTP?"

Digital Guardian should provide a simple answer:

1. Identify the risk.
2. Explain why.
3. Tell the user what NOT to do.
4. Tell the user what to do next.
5. Optionally involve a trusted family member.

The product should be designed to reduce panic and prevent impulsive actions.

---

# 3. Initial Target Customer

Do not initially target every Indian citizen.

## Primary persona

### Adult children protecting parents

Typical age:

- Adult child: 25–45
- Parent: 50+

Primary concern:

- Financial scams
- WhatsApp scams
- Fake government calls
- Digital-arrest scams
- UPI fraud
- Remote-access scams

### Key distribution insight

The person who buys the product may not be the person who uses it.

Example:

> Son/daughter installs Digital Guardian for parents.

This creates a natural family distribution mechanism.

---

# 4. V1 Problem Scope

Do not attempt to solve every cybercrime scenario initially.

Focus on five high-value categories.

## 4.1 Digital Arrest / Government Impersonation

Examples:

- Police impersonation
- CBI impersonation
- RBI impersonation
- ED impersonation
- TRAI impersonation
- Other authority impersonation

Typical indicators:

- Threat of arrest
- Legal pressure
- Urgency
- Video call
- Isolation
- Demand for money
- Request not to disconnect

---

## 4.2 UPI / Payment Scams

Examples:

- Fake payment requests
- Fake verification payments
- Investment transfers
- New beneficiary fraud
- Refund scams

Signals:

- Large payment
- New recipient
- Urgency
- Caller-directed payment
- Payment linked to suspicious interaction

---

## 4.3 WhatsApp / SMS Scams

Examples:

- Account blocking messages
- Fake KYC messages
- Courier scams
- Bank impersonation
- Government impersonation
- Malicious links

---

## 4.4 Job / Investment Scams

Examples:

- Fake work-from-home jobs
- Guaranteed returns
- Fake trading platforms
- Fake investment advisors
- Advance-fee scams

---

## 4.5 Remote-Access Scams

Examples:

- "Install this support app"
- "Share your screen"
- "Give us remote access"
- Fake customer-support calls

---

# 5. Product Evolution

The product should evolve through four major layers.

## Layer 1 — CHECK

User actively submits something:

- Phone number
- Message
- Screenshot
- URL
- QR code
- Government notice
- Payment request
- Voice/text description

## Layer 2 — PROTECT

The app uses supported Android capabilities and explicit user permissions to provide proactive warnings.

Potential signals:

- Caller information
- Known/reported suspicious numbers
- Notifications where appropriate
- URLs
- User-submitted screen content
- Scam patterns
- User-described conversation

## Layer 3 — INTERVENE

When risk becomes high:

> **STOP**

Show clear instructions:

- Do not transfer money.
- Do not share OTP.
- Do not share screen.
- Do not install remote-control software.
- Contact a trusted person.

## Layer 4 — RECOVER

If the user believes they have already been scammed:

- Preserve evidence
- Create incident timeline
- Explain next steps
- Provide official reporting guidance
- Notify trusted family member
- Help organize relevant evidence

---

# 6. Killer Workflow

The first product experience should be:

# "Check Something"

Home screen:

```text
DIGITAL GUARDIAN

        Is this a scam?

📞 Call
💬 Message
🔗 Link
📸 Screenshot
💰 Payment

🚨 I'M IN A SCAM
```

User submits a screenshot or message.

The system returns:

```text
🔴 HIGH RISK

Risk: 92/100

Detected:
✓ Government impersonation
✓ Threat of legal action
✓ Urgency
✓ Payment request
✓ Video-call coercion

DO NOT:
❌ Transfer money
❌ Share OTP
❌ Install remote-access software
❌ Share your screen

Recommended:
1. End the call
2. Contact someone you trust
3. Preserve evidence
4. Use official reporting channels
```

---

# 7. AI Safety Engine

The LLM must NOT be the sole decision maker.

Recommended architecture:

```text
INPUT
  |
  v
Normalization
  |
  v
Rule Engine
  |
  +-------------------+
  |                   |
  v                   v
Reputation Engine   AI Analysis
  |                   |
  +---------+---------+
            |
            v
       Risk Engine
            |
       +----+----+
       |         |
       v         v
     LOW       HIGH
       |         |
    Monitor  Intervention
```

## Risk factors

Examples:

- Known suspicious number
- Government impersonation
- Threat
- Urgency
- Payment request
- OTP request
- Remote-access request
- Suspicious URL
- Isolation request
- Video-call coercion

Initial scoring can use weighted signals, but thresholds must be calibrated through real-world testing.

Suggested initial categories:

- 0–29: Low
- 30–59: Suspicious
- 60–79: High
- 80–100: Critical

These are starting points, not final safety thresholds.

---

# 8. Scam Intelligence Database

Create a structured scam intelligence dataset.

Each case should contain:

```text
Scam Type
Attack Vector
Claimed Organization
Language
Threat Pattern
Payment Request
URL / Domain
Phone Number where legitimately available
Social Engineering Pattern
Recommended Action
Official Reporting Route
Source / Evidence
Last Verified Date
```

Example:

```text
Digital Arrest
|
+-- Police impersonation
+-- CBI impersonation
+-- ED impersonation
+-- RBI impersonation
|
+-- Threat
+-- Isolation
+-- Video call
+-- Fake documents
+-- Payment demand
+-- Remote-access request
```

This dataset becomes a core product asset.

---

# 9. AI / ML Strategy

Use a hybrid approach.

## On-device where practical

- Basic keyword detection
- URL checks
- Known scam signatures
- Lightweight classification
- OCR where appropriate
- Fast local risk checks

## Cloud where appropriate

- Complex reasoning
- Screenshot/document analysis
- Conversation analysis
- New scam-pattern analysis
- Knowledge retrieval

Benefits:

- Lower latency
- Lower cloud cost
- Better privacy
- Reduced token consumption
- Better offline/poor-network resilience

---

# 10. Privacy Principle

Privacy must be a first-class product feature.

Do not unnecessarily store:

- Full call recordings
- Raw microphone data
- OTPs
- UPI PINs
- Banking credentials
- Passwords

Use:

- Explicit consent
- Data minimization
- Encryption in transit
- Encryption at rest
- Clear retention policies
- User deletion controls
- Secure authentication
- Audit logging

The product should never secretly monitor users.

---

# 11. Android-First Strategy

## Technology

### Android

- Kotlin
- Jetpack Compose
- Native Android architecture

Native Android is preferred because the product will depend on Android-specific security and telephony capabilities.

### Backend

- ASP.NET Core / .NET
- REST APIs
- API Gateway
- PostgreSQL/Aurora
- Redis
- S3
- SQS
- Firebase Cloud Messaging

### AI

Use an abstraction layer so model providers can be changed without redesigning the application.

---

# 12. Android Capabilities

The roadmap should use supported Android APIs and explicit user permissions.

Potential capabilities include:

- Call screening
- Caller identification
- Notifications where explicitly permitted
- User-initiated screenshot/image analysis
- User-initiated protection mode
- Local processing

Do not make the product dependent on unrestricted AccessibilityService usage or hidden monitoring.

Google Play and Android permissions/policies must be reviewed before launch.

---

# 13. Real-Time Scam Protection — Long-Term Goal

Eventually:

```text
Suspicious Call
      |
      v
Protection Mode
      |
      +--> Caller Risk
      +--> User-provided Screen Content
      +--> Notification Signals
      +--> Scam Pattern Detection
      +--> User-described Conversation
      |
      v
Risk Engine
      |
      v
🚨 HIGH RISK
      |
      +--> Stop
      +--> Trusted Person
      +--> Save Evidence
      +--> Reporting Help
```

Important:

Do not promise universal real-time interception or recording of calls/video calls.

Platform capabilities and policies vary.

---

# 14. Scam Mode / Panic Button

A highly visible feature:

# 🚨 I'M IN A SCAM

When activated:

```text
STOP

Do NOT:
❌ Transfer money
❌ Share OTP
❌ Share screen
❌ Install apps
❌ Follow instructions

[ CALL TRUSTED PERSON ]

[ SAVE EVIDENCE ]

[ GET REPORTING HELP ]
```

This should be usable by someone who is panicking.

No complicated interface.

---

# 15. Trusted Family Network

During onboarding:

> Who should protect you?

User adds:

- Daughter
- Son
- Spouse
- Brother
- Trusted friend

High-risk event:

```text
🚨 Possible Scam Detected

A high-risk interaction may be happening.

[Alert Trusted Person]
```

Trusted person receives an alert with appropriate privacy controls.

Example:

> Your parent may be experiencing a high-risk interaction involving a suspected financial scam.

Possible actions:

- Call user
- Open incident
- View limited alert details
- Help user stop the interaction

---

# 16. Payment Protection

Long-term feature.

Example:

```text
Suspicious interaction
        +
Large payment
        +
New recipient
        |
        v
     STOP & CHECK
```

Display:

> This transaction may be associated with a high-risk scam pattern.

Options:

- Cancel
- Ask Trusted Person
- Continue

Initial versions should focus on warnings and confirmation workflows.

Do not claim universal ability to block UPI/bank transactions.

Deeper payment intervention would require appropriate banking/financial partnerships and permissions.

---

# 17. Free Consumer Tools

These are important for organic acquisition.

Build web tools such as:

- Check suspicious message
- Check phone number
- Check URL
- Check QR
- Check screenshot
- Check government notice
- Check investment offer
- Check job offer
- Check WhatsApp message

These should be discoverable through search and shareable through WhatsApp.

At the end:

> Want continuous protection?

> **Get Digital Guardian for Android.**

The free utility becomes the marketing engine.

---

# 18. Organic Growth Strategy

The product should not depend primarily on paid advertising.

## Search-driven acquisition

People naturally search:

- Is this CBI video call a scam?
- Is digital arrest real?
- Is this RBI SMS genuine?
- Is this courier message a scam?
- Is this work-from-home offer genuine?
- Is this UPI request safe?

Create useful, accurate content around these high-intent queries.

## WhatsApp sharing

User checks something and can share the result:

> "I checked this with Digital Guardian."

Then the recipient can check their own message.

## Family loop

```text
Person receives scam
        |
        v
Checks with Guardian
        |
        v
Guardian warns
        |
        v
Protect your family
        |
        +--> Parent
        +--> Spouse
        +--> Sibling
        |
        v
Family plan
```

---

# 19. Subscription Model

The product should be freemium.

## Free

₹0

- 5 checks/month
- URL checking
- Message checking
- Screenshot analysis
- Basic caller reputation
- Scam education
- Reporting guidance

## Personal

₹49/month or approximately ₹399/year

- Unlimited checks
- Caller protection
- Advanced AI analysis
- Scam history
- Incident reports

## Family

₹99/month or approximately ₹799/year

Up to 5 people.

Includes:

- Family protection
- Trusted contacts
- High-risk alerts
- Parent protection
- Shared scam intelligence

This should be the main consumer plan.

## Premium Guardian

₹199/month

Potentially includes:

- Everything in Family
- Advanced protection
- Financial-risk alerts
- Identity/document risk monitoring
- Priority incident assistance

Pricing should be validated with real users before final launch.

---

# 20. B2B2C Opportunity

Long-term distribution partners:

### Banks

Protect customers.

### Telecom operators

Protect subscribers.

### Employers

Protect employees and families.

### Schools

Protect parents and students.

### Insurance companies

Cyber protection add-on.

### Senior citizen organizations

Digital safety programs.

### Government

Citizen cyber-safety deployments.

The goal is to eventually acquire users through ecosystem partners rather than only direct consumer marketing.

---

# 21. Scam Intelligence Network Effect

With appropriate privacy protections and consent:

```text
More users
    |
    v
More scam signals
    |
    v
Better scam intelligence
    |
    v
Better detection
    |
    v
More trust
    |
    v
More users
```

Data should be anonymized/minimized where possible and used only under clearly defined consent and privacy policies.

---

# 22. Initial Product Screens

## Home

```text
┌───────────────────────────┐
│ 🛡️ Digital Guardian      │
│                           │
│     YOU ARE PROTECTED     │
│                           │
│ 🔍 Check Something        │
│                           │
│ 📞 Check a Call           │
│ 💬 Check a Message        │
│ 🔗 Check a Link           │
│ 📸 Check Screenshot       │
│ 💰 Check Before Paying    │
│                           │
│ 👨‍👩‍👧 Family Protection   │
│                           │
│ Recent Alerts: 0          │
└───────────────────────────┘
```

## Result

```text
🔴 HIGH RISK

Risk score: 94/100

Detected:
✓ Government impersonation
✓ Threat
✓ Urgency
✓ Payment request
✓ Video-call coercion

DO NOT:
❌ Transfer money
❌ Share OTP
❌ Share screen
❌ Install software

[ END CALL ]

[ ALERT TRUSTED PERSON ]

[ SAVE EVIDENCE ]
```

---

# 23. MVP Development Strategy

Do not start with the full Android app.

Start with the AI/safety engine.

## Stage 1

Build a simple web prototype:

```text
DIGITAL GUARDIAN

"Is this a scam?"

[ Paste message ]

[ CHECK NOW ]
```

Output:

- Risk level
- Scam category
- Reasons
- Recommended actions

This allows rapid iteration.

---

# 24. Testing Dataset

Create at least 500 test scenarios initially.

Suggested distribution:

- 100 genuine messages
- 100 obvious scams
- 100 sophisticated scams
- 100 borderline cases
- 100 multilingual/Hinglish cases

Track:

### False positives

Legitimate content incorrectly classified as risky.

### False negatives

Scams incorrectly classified as safe.

False negatives are especially important because they can cause financial harm.

When uncertain, the system should prefer:

> "We cannot confirm this is safe. Please verify independently."

rather than:

> "This is safe."

---

# 25. Initial 30-Day Plan

## Week 1 — Problem Research

- Interview 20–30 people
- Focus on real scam experiences
- 10 people aged 50+
- 10 adult children
- 5 small-business owners
- 5 people with suspicious-call/message experience

Questions:

- Have you received a suspicious call?
- What happened?
- What did you do?
- Who did you ask?
- What were you afraid of?
- Would an app warning have helped?
- Would you pay for family protection?

Do not pitch the product initially.

---

## Week 2 — Product Definition

Create:

- PRD
- User journeys
- Scam taxonomy
- Risk model
- Architecture
- Privacy requirements
- Security requirements
- MVP scope

---

## Week 3 — AI Safety Engine

Build:

- Scam classifier
- Rule engine
- Risk scoring
- Scam knowledge base
- LLM orchestration
- Initial evaluation framework

---

## Week 4 — Web Prototype

Build:

- Landing page
- "Is This a Scam?" checker
- Screenshot analysis
- Message analysis
- Basic URL analysis
- Result page
- Feedback collection

---

# 26. Six-Month Roadmap

## Month 1

Foundation:

- Product research
- PRD
- UX
- Architecture
- Scam dataset

## Month 2

AI Scam Checker:

- Text
- Screenshot
- URL
- Phone
- QR

## Month 3

Caller Protection:

- Call screening
- Caller reputation
- Local risk engine
- Alerts

## Month 4

Family Protection:

- Trusted contacts
- Family groups
- Alerts
- Incident history

## Month 5

Advanced Protection:

- Conversation analysis
- Voice/transcript workflows
- Scam Mode
- Evidence collection

## Month 6

Monetization + Beta:

- Subscription
- Google Play billing
- Family plan
- Analytics
- Referral system
- 1,000–5,000 beta users

---

# 27. Team

Initial team can be small.

## Founder / Technical Lead

- Architecture
- Backend
- AI orchestration
- Cloud
- Product decisions

## Android Developer

- Kotlin
- Jetpack Compose
- Android security/telephony APIs

## AI/ML Engineer

- Scam classification
- OCR
- Speech
- Evaluation
- Local model experimentation

## UI/UX Designer

Part-time/freelance.

## Security/Privacy Specialist

Part-time initially.

---

# 28. Technology Stack

## Android

- Kotlin
- Jetpack Compose
- Android native APIs

## Backend

- ASP.NET Core
- .NET
- REST APIs

## Cloud

- AWS
- API Gateway
- ECS/Lambda as appropriate
- S3
- SQS
- CloudWatch

## Database

- PostgreSQL / Aurora

## Cache

- Redis

## Push

- Firebase Cloud Messaging

## Authentication

- Cognito/Auth0 or equivalent

## AI

- Model abstraction layer
- LLM
- Local SLM
- OCR
- Speech-to-text
- Embedding/RAG where useful

---

# 29. Cost Optimization

The product should be designed for low inference cost.

Principles:

1. Perform simple checks locally.
2. Use rules before LLM calls.
3. Cache known results.
4. Use small models for classification.
5. Use larger models only for complex reasoning.
6. Keep prompts compact.
7. Avoid repeatedly analyzing the same content.
8. Store structured scam intelligence.
9. Use asynchronous processing where real-time response is not required.
10. Track cost per user and cost per scam check.

Target:

> Keep free-user AI cost low enough that organic acquisition remains economically viable.

---

# 30. Security Requirements

Because this product may handle sensitive content, security must be built in from the beginning.

Requirements:

- Encryption in transit
- Encryption at rest
- Secure token storage
- MFA where appropriate
- Device binding where appropriate
- Rate limiting
- Abuse detection
- Audit logging
- Data minimization
- Data deletion
- Consent management
- Secure secrets management
- Least-privilege access
- Security monitoring
- Incident response plan

Never ask users for:

- UPI PIN
- Banking password
- OTP
- Card PIN
- Remote-control credentials

---

# 31. Android → iOS

Build backend and product logic platform independently.

```text
Android ──────┐
              |
iOS ──────────┼──> API / Safety Engine
              |
Web ──────────┘
```

Android first.

iOS second.

Do not assume feature parity because Android and iOS expose different capabilities and permissions.

---

# 32. Metrics

Do not focus only on downloads.

## Protection metrics

- Scam checks
- High-risk events
- User-reported prevented loss
- Family alerts
- Incidents handled

## Engagement

- Checks per user/month
- Weekly active protected users
- Repeat checks
- Family members added

## Business

- Free-to-paid conversion
- Annual subscription rate
- Family-plan adoption
- Churn
- B2B conversion

## North-star impact metric

Potentially:

> **Estimated / user-reported financial loss avoided through Digital Guardian**

This must be clearly labeled as estimated or user-reported unless independently verified.

---

# 33. Long-Term Product Vision

Do not position the product permanently as a "scam detector".

The long-term product is:

# DIGITAL SAFETY PLATFORM

Potential future capabilities:

- Identity theft protection
- Account takeover detection
- Malicious-link protection
- Fake-app detection
- Remote-access attack detection
- Investment scam detection
- Job scam detection
- Deepfake scam risk analysis
- Romance scam detection
- Fake customer-support detection
- Social-engineering protection
- Child online safety
- Senior citizen protection

---

# 34. Business Flywheel

```text
FREE TOOLS
    |
    v
Organic Discovery
    |
    v
Downloads
    |
    v
Scam Protection
    |
    v
Family Protection
    |
    v
Paid Subscription
    |
    v
More Scam Signals
    |
    v
Better Detection
    |
    v
More Trust
    |
    +---- Banks
    |
    +---- Telecom
    |
    +---- Employers
    |
    +---- Schools
    |
    +---- Insurance
    |
    +---- Government
    |
    v
Millions Protected
```

---

# 35. Initial Business Targets

Do not optimize for one million downloads immediately.

Target:

### Stage 1

500 real users

### Stage 2

1,000 families

### Stage 3

10,000 users/families

### Stage 4

100,000 protected users

### Stage 5

B2B2C partnerships

Illustrative revenue scenarios:

100,000 families × ₹799/year = ₹7.99 crore/year

1,000,000 families × ₹799/year = ₹79.9 crore/year

These are scenarios, not forecasts.

---

# 36. Product Principles

The product should follow these principles:

## 1. Safety over engagement

Never encourage unnecessary fear just to increase usage.

## 2. Explain every warning

Users should understand why something is suspicious.

## 3. Never guarantee safety

Avoid claims such as:

> "100% safe."

Use:

> "No known risk detected."

or:

> "We cannot confirm this is safe."

## 4. Privacy by design

Minimize data collection.

## 5. Human-in-the-loop

When risk is high, trusted people should be easy to involve.

## 6. Simple for non-technical users

Especially parents and senior users.

## 7. Local-language first

Initial:

- English
- Hindi
- Hinglish

Then expand to major Indian languages.

## 8. Build trust before monetization

A safety product must earn credibility.

---

# 37. Immediate Next Actions

The first execution sequence should be:

### Action 1

Finalize the product name/brand.

### Action 2

Conduct 20–30 user interviews.

### Action 3

Create the detailed PRD.

### Action 4

Create the scam taxonomy.

### Action 5

Build the 500-case evaluation dataset.

### Action 6

Build the AI safety engine prototype.

### Action 7

Build the web "Is This a Scam?" prototype.

### Action 8

Test with real users.

### Action 9

Finalize Android architecture.

### Action 10

Start Android MVP development.

---

# 38. First Release Definition

The first meaningful release should NOT attempt to be the full Digital Guardian vision.

## Android V1

Must provide:

- Account creation
- Home dashboard
- Check message
- Check screenshot
- Check URL
- Check phone number
- Risk classification
- Explain why
- Recommended action
- Scam history
- Scam Mode
- Trusted contact basics
- Feedback/reporting
- Privacy controls

Later versions:

- Caller protection
- Family protection
- Real-time protection
- Payment-risk workflows
- Advanced incident response

---

# 39. Final Product Direction

The product journey is:

```text
CHECK
  ↓
WARN
  ↓
PROTECT
  ↓
ALERT FAMILY
  ↓
PREVENT
  ↓
RECOVER
```

The ultimate goal:

> **Digital Guardian should become the trusted safety layer between an Indian citizen and the increasingly sophisticated digital scams targeting them.**

The first version is deliberately simple:

> **Someone sends you something suspicious → Digital Guardian tells you what it is, why it is suspicious, and what you should do next.**

That is our starting line.

---

## Current Status

**Product concept:** Defined  
**Target market:** India  
**Primary user:** Families protecting parents  
**Platform:** Android first  
**Business model:** Freemium + Family subscription + B2B2C  
**MVP:** Scam checking + risk explanation + recommended action  
**First technical milestone:** AI safety engine  
**First growth channel:** Organic search + WhatsApp sharing  
**First validation milestone:** 20–30 interviews + 500 test cases  
**First launch target:** 1,000–5,000 beta users  

---

# Next Document

The next artifact should be the **Detailed Product Requirements Document (PRD)** containing:

- Detailed user personas
- User stories
- User journeys
- Functional requirements
- Non-functional requirements
- Screen-by-screen specification
- API requirements
- AI prompts/flows
- Risk engine specification
- Subscription flows
- Analytics events
- Acceptance criteria
- MVP vs V2 feature matrix
- Development epics and backlog

This PRD should become the source of truth for the Android and backend development.
