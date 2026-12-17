# Dabba: BRD Plan (draft from the discovery call)

| | |
|---|---|
| **Status** | Draft — not confirmed with client. Superseded in detail by `docs/02-brd/requirement-brd.md` |
| **Source** | `Dabba discovery call.docx` (auto-generated transcript, about 5 min, ended early) |
| **Owner** | Founder (client product owner) |
| **Last updated** | 2026-12-17 |
| **Purpose** | Pull the requirements, business rules and open questions out of the call, so the full BRD and the next client session can be planned |

---

## 1. Product in one line

Dabba is a marketplace that connects **home cooks** (aunties, retired people) with **office workers, students, flatmates and families**. Customers take a **prepaid monthly subscription** to home-style lunch, delivered every working day.

## 2. Stakeholders (roles inferred from the call)

| Person | Apparent role | What they care about |
|---|---|---|
| Aniruddha | Founder / product owner | Customer promise, flexibility, fairness, growth |
| Rahul | Operations lead (team of 3) | Cook retention, capacity, early warning of problems |
| Mitul | Delivery / logistics | Rider flow, steel boxes, office access, network dead zones |
| Shatakshi | Finance | Month-end reconciliation "to every rupee" |
| Vandith | Interviewer (our side) | |

## 3. Scope as stated

There are four apps: **Customer**, **Cook**, **Rider** and **Ops console** (for Rahul's team). The finance and reconciliation needs imply a fifth surface, either a **Finance / back-office** view or part of the Ops console.

Launch scale: **2,000 subscribers** and either **15 or 50 cooks**. The transcript is ambiguous here (see Q1).

## 4. Requirements by persona

Priorities: **M** = must for launch, **S** = should, **C** = could. Treat them as a starting point to validate with the client.

### 4.1 Customer

| ID | Requirement | Pri | Notes |
|---|---|---|---|
| CU-01 | Discover home cooks near me (location based), see the weekly menu, price and rating | M | |
| CU-02 | Subscribe monthly with advance payment | M | |
| CU-03 | Skip a single day | M | Cut-off rule needed (BR-01) |
| CU-04 | Pause for a date range (holidays) | M | |
| CU-05 | Redirect a day's delivery to another address (e.g. a second office) | S | Has to fit rider routing |
| CU-06 | Pay only for meals actually received: skipped or undelivered meals become credit or refund | M | Core promise ("that's our whole thing") |
| CU-07 | Dietary profile: allergies (e.g. peanut), Jain (no onion or garlic), and similar | M | Safety-critical. Substitute cooks must respect it too |
| CU-08 | Shared subscription for flatmates or a family | S | Who pays, who manages, one address or many? |
| CU-09 | Free trial for new customers, one per real person | M | Pilot abuse: one person took the trial 4 times |
| CU-10 | Referral reward | C | Reward not decided yet |
| CU-11 | Automatic, fair compensation when food is late, wrong or missing | M | See BR-05 |
| CU-12 | Rate meals and cooks | S | |

### 4.2 Cook

| ID | Requirement | Pri | Notes |
|---|---|---|---|
| CK-01 | Publish the weekly menu | M | Should declare ingredients and allergens to support CU-07 |
| CK-02 | Declare daily capacity. The system **never** assigns more than that | M | Hard rule: two pilot cooks left over this |
| CK-03 | Set and change own prices | M | Needs a rule for active prepaid subscriptions (Q6) |
| CK-04 | Report unavailability (sick, gas cylinder, festival) | M | Triggers BR-03 |
| CK-05 | See confirmed meal counts early enough to buy groceries | M | Drives the cut-off (BR-01) |
| CK-06 | Weekly payouts with a clear statement | M | |

### 4.3 Rider

| ID | Requirement | Pri | Notes |
|---|---|---|---|
| RD-01 | Multi-kitchen pickup route, all drops done before lunch | M | |
| RD-02 | Track steel boxes out and back; flag boxes not returned | M | Boxes are being lost. Deposit or penalty model? (Q9) |
| RD-03 | Handover at reception where riders aren't allowed in, with proof of delivery | M | |
| RD-04 | **Offline-first**: mark pickup or delivery with no signal, see clearly that it is saved locally, sync later | M | IT-park basements have no network |
| RD-05 | Timestamped pickup and handover events | M | Settles "kitchen was late" vs "rider was late" (BR-05) |

### 4.4 Ops console

| ID | Requirement | Pri | Notes |
|---|---|---|---|
| OP-01 | Live day board: orders, cook status, rider status, exceptions | M | Replaces WhatsApp groups |
| OP-02 | Proactive alerts that reach ops **before the customer calls** | M | Cook down, pickup late, rider stalled, capacity short |
| OP-03 | Manual override for reassignment, compensation and credits | M | |
| OP-04 | Cook and rider onboarding and management | S | |

### 4.5 Finance

| ID | Requirement | Pri | Notes |
|---|---|---|---|
| FN-01 | Ledger covering advance money, credits, refunds, compensation, trial cost, commission and cook payouts | M | Must tally at month end to the rupee |
| FN-02 | Month-end reconciliation report | M | Pilot books were materially off |
| FN-03 | Weekly cook payout statement (meals, price, commission, deductions) | M | |

## 5. Business rules to define

These rules decide most of the design. Each needs an owner and a decision before the full BRD.

| ID | Rule | Tension heard on the call |
|---|---|---|
| BR-01 | **Cut-off** for skip, pause and redirect | Cooks shop early (Rahul) vs "we can't be very strict" (Aniruddha) |
| BR-02 | **Late cancellation cost.** Who pays for food already bought (customer, cook or Dabba)? | Not resolved. "Customer pays only for what they get" vs the cook's sunk cost |
| BR-03 | **Guaranteed lunch every working day.** When a cook drops out, reassign automatically to a backup cook with spare capacity, a compatible diet and a reachable route | Today it's manual phone calls. Needs reserve capacity, and "working day" has to be defined |
| BR-04 | **Assignment fairness.** Better-rated cooks get more orders, but new cooks still get a chance | Ranking vs exploration; must stay inside CK-02 capacity |
| BR-05 | **Compensation and fault attribution.** Who pays for late, wrong or missing food | Rider and kitchen blame each other, so evidence must come from RD-05 timestamps |
| BR-06 | **Commission** per meal: rate, and whether it changes when the cook changes price | |
| BR-07 | **Trial eligibility.** What counts as "one person" (phone, device, address, payment method)? | |
| BR-08 | **Mid-subscription price change** by a cook | Cook autonomy vs a prepaid customer |

## 6. Non-functional requirements (early view)

- **Offline-first rider app** with a local queue, idempotent sync and a clear sync status (RD-04).
- **Financial integrity**: an append-only, double-entry style ledger that is auditable and reconciles exactly (FN-01).
- **Time-critical daily window**: the morning from cut-off to lunch needs reliable alerts and auto-reassignment within minutes.
- **Allergen safety**: dietary constraints are hard filters, never soft preferences.
- **Usability for cooks**: likely low-tech users, so consider a regional-language UI and a very simple flow (to validate).
- **Scale**: 2,000 subscribers is roughly 2,000 meals on peak working days in one city. The load is small, so correctness matters more than scaling.

## 7. Open questions for the next session

1. **Cook count at launch: 15 or 50?** The transcript has "fifteen", then "fifty", then "that's what I said". 2,000 ÷ 15 is about 133 meals per cook, which is unrealistic for a home cook, so 50 seems more likely.
2. **Timeline and budget.** The call dropped at "can we get it by…"
3. **Pricing discussion** never happened (Shatakshi joined to discuss it).
4. City or cities, delivery zones, lunch only or other meals too, and the delivery window.
5. Definition of a "working day": national holidays, the customer's own office holidays?
6. Cook price change during an active subscription.
7. Shared subscription mechanics: one payer or split, one address or many, per-person diet.
8. Rider model: employed, gig, or a third-party logistics partner.
9. Steel-box loss: deposit, penalty, or just tracking?
10. Payment gateway, refund method (to source or to wallet), and GST invoicing.
11. Cook compliance: FSSAI registration, KYC, bank details.
12. **Pilot data**: number of cooks, subscribers, skip rates, failure incidents, and the finance mismatch.
13. Notification channels (WhatsApp, SMS, push) and languages.
14. Must all four apps ship at launch, or can there be a phased MVP?

## 8. Transcript corrections assumed

The transcript was auto-generated. These readings are assumed and should be confirmed:

| Transcript says | Read as |
|---|---|
| home books | home cooks |
| near buy | nearby |
| paws | pause |
| energies | allergies |
| jane | Jain |
| launch | lunch |
| writers | riders |
| permission | commission |
| bare | bear |
| what's up | WhatsApp |

## 9. Next steps (FDE)

1. **Send a recap** of this document's sections 3–5 to the client, with the Section 7 questions, and book a 60-minute follow-up with all four stakeholders. The first call ended early.
2. **Ask for pilot artefacts**: the WhatsApp ops flow, the finance sheet for the month that didn't tally, the cook list with capacities, and any delivery logs.
3. **Run decision workshops for BR-01 to BR-05.** These five rules drive the data model and most of the edge cases.
4. **Map the daily timeline**: menu publish, cut-off, grocery purchase, cooking, pickup, delivery, box return, and settlement. Show where each exception enters it.
5. **Propose MVP phasing**, for example:
   - Phase 1: customer subscribe, skip and pause; cook menu and capacity; ops console with manual reassignment; ledger.
   - Phase 2: auto-reassignment, offline rider app, compensation automation.
   - Phase 3: referrals, ratings-based ranking.
6. **Write the full BRD** using this outline: Context and goals → Personas → Scope (in/out) → Functional requirements (by persona, with acceptance criteria) → Business rules → NFRs → Data and integrations → Reporting and reconciliation → Assumptions and risks → Success metrics → Phasing and milestones.
7. **Agree success metrics**, for example: delivered-on-time %, meals missed per 1,000, cook churn, trial-to-paid conversion, month-end reconciliation variance (target ₹0).

## 10. Key risks

- **Promise vs capacity**: a guaranteed lunch with a hard cook capacity cap needs reserve capacity. Without it, a bad day means missed meals.
- **Flexibility vs cook economics**: lenient cancellations push grocery losses onto someone. Unresolved, this will cause cook churn again.
- **Money integrity**: prepaid money, partial refunds, compensation and weekly payouts make reconciliation complex. It needs to be designed in from the start.
- **Allergen incident**: one wrong substitution is a safety and reputation event.
