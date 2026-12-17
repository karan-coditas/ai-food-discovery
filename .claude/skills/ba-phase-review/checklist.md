# BA phase review checklist

Mark each item **Pass / Gap / N/A**. Every Gap becomes a finding.

## A. Context and scope
- A1. The problem statement and business goals are clear and measurable (success metrics are stated).
- A2. In scope and **out of scope** are both explicit.
- A3. The launch scale is stated: users, transactions per day or peak, geography, languages.
- A4. Phasing or MVP boundary is stated, or explicitly listed as an open question.
- A5. Assumptions and constraints (budget, timeline, regulatory, tech) are listed.

## B. Stakeholders and personas
- B1. Every persona that is mentioned has at least one requirement.
- B2. Every requirement belongs to a persona or a system actor.
- B3. There is an approver for the document (role), and each business rule has an owner.
- B4. Internal and back-office personas (ops, finance, support, admin) aren't forgotten.

## C. Requirement quality
- C1. Each requirement is a single, testable behaviour (no bundles joined with "and").
- C2. No vague terms without a number: *fast, simple, user-friendly, real-time, robust, scalable, seamless, etc., as needed*.
- C3. Each requirement has a priority (MoSCoW), and the priorities are believable (not all M).
- C4. Must-haves don't depend on Could or Won't items.
- C5. IDs are unique and consistent; there are no duplicate or overlapping requirements.
- C6. Requirements say *what*, not *how* (no needless solution lock-in).
- C7. Acceptance criteria exist, or can be derived without guessing.

## D. Business rules
- D1. Every rule that drives the data model, money or safety logic is **decided**, or flagged as a blocker with an owner.
- D2. Rules don't contradict each other or the requirements.
- D3. Time-based rules state their cut-off, timezone, and how weekends and holidays are handled.
- D4. Money rules state who pays, when, how much, rounding, and how refunds and reversals work.
- D5. Allocation or assignment rules state their limits (capacity, fairness) and what happens when they can't be met.

## E. Lifecycle and failure paths (per core entity)
- E1. Create, read, update, cancel or close, and delete or archive are all covered.
- E2. State transitions are listed (a state model, or one can be inferred without guessing).
- E3. Failure paths: a dependency fails, partial completion, timeout, a duplicate request, a late action.
- E4. Reversal paths: refund, credit, undo, compensation.
- E5. Manual override by ops or admin is defined where automation can fail.
- E6. Notifications: who is told what, when, and on which channel.

## F. Data, integrations and reporting
- F1. Core entities and their key attributes can be identified.
- F2. Sources of truth and data ownership are clear.
- F3. External integrations are listed (payments, maps, messaging, identity, accounting), with the direction of data flow.
- F4. Reports and reconciliations are defined: who needs them, how often, and the fields.
- F5. Data migration from the client's existing tools or sheets is covered or explicitly out of scope.
- F6. Audit trail needs are stated (who did what, and when).

## G. Non-functional requirements
- G1. Security: authentication method, roles and permissions matrix.
- G2. Privacy: which personal data, its retention, consent, deletion requests, and the applicable law.
- G3. Performance: response times and throughput at peak, with numbers.
- G4. Availability and support: uptime target, support hours, what happens on an outage.
- G5. Offline or poor-network behaviour where field users exist.
- G6. Accessibility, and localisation or language.
- G7. Compliance and regulatory: tax and invoicing, industry licences, KYC.
- G8. Observability and alerting needs for operations.
- G9. Devices and platforms: web, iOS, Android, minimum versions, low-end devices.

## H. Edge cases and abuse
- H1. Boundary values: zero, max, exactly at the cut-off, month or year end, timezone and daylight-saving.
- H2. Concurrency: two actors change the same thing at once, or capacity is over-subscribed.
- H3. Abuse and fraud: repeated free trials, referral gaming, fake accounts.
- H4. Safety-critical constraints (allergens, medical, financial limits) are **hard** rules with tests.

## I. Open questions and traceability
- I1. Every open question has an owner (role) and is in `docs/open-questions.md`.
- I2. Every requirement can be traced to a source (call, email, decision).
- I3. Contradictions in the source (e.g. two different numbers) are surfaced, not resolved silently.
- I4. Transcript or wording corrections are listed.
