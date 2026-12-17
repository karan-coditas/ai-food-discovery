# Dabba: Business Requirements Document (detailed)

| | |
|---|---|
| **Status** | Draft — not confirmed with client |
| **Source** | `Dabba discovery call.docx` (auto transcript, about 5 min, ended early, call date not stated in the file; to be filed under `docs/00-client-inputs/`) and [`../01-discovery/2026-12-17-dabba-discovery.md`](../01-discovery/2026-12-17-dabba-discovery.md) |
| **Owner** | Client founder / product owner |
| **Last updated** | 2026-12-17 |
| **Purpose** | Full requirement set for the Customer, Cook, Rider and Ops / Finance apps, with business rules, edge cases and the POC vs Full split. Input to `/ba-phase-review` and `/brd-module-splitter` |

## 0. How to read this document

### 0.1 Columns and tags

| Column / tag | Values |
|---|---|
| **Pri** (MoSCoW, all *proposed*) | **M** must · **S** should · **C** could · **W** won't (this phase) |
| **Phase** | **POC**: built in the proof of concept and carried into Full. **POC-lite**: a simplified or manual version in the POC, replaced in Full (the change is described in §3.3). **FULL**: Full delivery only |
| **Basis** | **Call**: stated on the discovery call (unconfirmed transcript). **Inferred**: FDE inference from the call. **Proposed**: FDE proposal, not discussed |
| **Links** | Business rules (`BR-NN`), open questions (`Q-NNN`), assumptions (`A-NNN`) |

### 0.2 Persona prefixes

| Prefix | Persona |
|---|---|
| `CU` | Customer, including group subscription owners and members |
| `CK` | Cook |
| `RD` | Rider |
| `OP` | Ops agent / ops lead |
| `FN` | Finance |
| `AD` | Admin / founder |
| `SY` | System actor: automated behaviour with no human trigger |

### 0.3 Conventions

- **IDs from the short plan keep their meaning.** CU-01..12, CK-01..06, RD-01..05, OP-01..04, FN-01..03 and BR-01..08 mean the same as in [`2026-12-17-dabba-discovery.md`](../01-discovery/2026-12-17-dabba-discovery.md). New items continue the numbering.
- **Nothing here is confirmed by the client.** Every number the client did not state is an assumption `A-NNN` (§12), linked to a question `Q-NNN` that confirms it ([`../open-questions.md`](../open-questions.md)).
- **Time and money units:** all times are **IST**. All money is stored as **integer paise (INR)**.
- **Edge-case labels:** `E-NN` labels in §8 are local to this document.

---

## 1. Background and goals

### 1.1 Problem (Basis: Call)

- **Supply side:** home cooks (aunties, retired people) make good food but have no proper way to sell it.
- **Demand side:** office workers and students want *ghar ka khana* (home-style food) every day without thinking about it.

**Pilot pain points heard on the call:**

| Pain point | Who raised it |
|---|---|
| Cooks pushed beyond capacity. Two cooks left | Ops lead |
| Cook dropouts handled by phoning other cooks by hand | Ops lead |
| Steel boxes lost | Delivery lead |
| Rider app hangs in a basement with no network. The rider can't tell whether a delivery was marked | Delivery lead |
| Kitchen and rider blame each other for lateness | Delivery lead |
| One person took the free trial four times | Finance lead |
| Ops runs on WhatsApp groups | Ops lead |
| Month-end books did not tally | Finance lead |

### 1.2 Value proposition (Basis: Call)

1. **Customer:** a guaranteed home-style lunch every working day. Flexibility to skip, pause or redirect. Pays only for meals actually received.
2. **Cook:** steady prepaid demand. Sets their own price and menu. Never pushed past declared capacity. Paid weekly.
3. **Dabba:** a commission on every meal.

### 1.3 Success metrics

The metrics are inferred from the pain points. The targets are proposed as A-021 and need confirming through Q-020.

| KPI | POC target | Full target |
|---|---|---|
| Locked meals delivered by the delivery deadline | ≥ 95% | ≥ 98.5% |
| Meals missed (neither delivered nor substituted) per 1,000 locked | ≤ 10 | ≤ 2 |
| Capacity breaches (meals assigned above declared capacity) | 0 | 0 |
| Diet / allergen violations delivered | 0 | 0 |
| Incidents detected by the system before a customer complaint | ≥ 60% | ≥ 90% |
| Month-end reconciliation variance | ₹0 | ₹0 |
| Duplicate trials per 100 trials | ≤ 2 | ≤ 0.5 |
| Monthly active-cook churn | Measure | ≤ 5% |
| Renewal rate after cycle 1 | Measure | ≥ 70% |
| Boxes lost per 1,000 deliveries | Measure | ≤ 5 |

---

## 2. Stakeholders, personas and apps

### 2.1 Stakeholders (roles inferred)

| Person | Apparent role | Cares about (Basis: Call) |
|---|---|---|
| Aniruddha | Founder / product owner | The customer promise, flexibility, fairness, growth |
| Rahul | Operations lead (team of 3) | Cook retention, capacity, hearing about problems before the customer calls |
| Mitul | Delivery lead | Rider flow, steel boxes, office access, network dead zones |
| Shatakshi | Finance lead | Books that tally "every rupee" at month end |
| Vandith | Interviewer (FDE side) | — |

### 2.2 Persona to app mapping

| Persona | App | Basis |
|---|---|---|
| Customer (CU) | Customer app (Android, iOS) | Call |
| Cook (CK) | Cook app (Android) | Call |
| Rider (RD) | Rider app (Android, offline-first) | Call |
| Ops (OP) | Ops console (web) | Call |
| Finance (FN) | Finance module in the ops console (web) | Inferred: finance needs on the call imply a surface |
| Admin (AD) | Admin module in the ops console (web) | Inferred |

### 2.3 Roles and permissions (Proposed)

| Capability | Ops agent | Ops lead | Finance | Admin |
|---|---|---|---|---|
| View day board and incidents | ✔ | ✔ | View | ✔ |
| Reassign a cook or rider | ✔ | ✔ | — | ✔ |
| Grant compensation within the cap (BR-05) | ✔ | ✔ | — | ✔ |
| Grant compensation above the cap | — | ✔ | — | ✔ |
| Waive a box charge | — | ✔ | — | ✔ |
| Decide a deduction dispute | — | ✔ | — | ✔ |
| Issue a refund to source | — | — | ✔ | ✔ |
| Prepare a payout batch (maker) | — | — | ✔ | — |
| Approve a payout batch (checker) | — | — | — | ✔ |
| Post a manual ledger adjustment (maker) | — | — | ✔ | — |
| Approve a manual ledger adjustment (checker) | — | — | — | ✔ |
| Change business-rule configuration | — | — | — | ✔ |

---

## 3. Scope and delivery phasing

### 3.1 In scope

1. Four client surfaces: the Customer, Cook and Rider apps, plus the Ops console with Finance and Admin modules. One backend serves all four.
2. Integrations: payment gateway, payouts, maps and geocoding, SMS or WhatsApp, push (§10).

### 3.2 Out of scope (both phases, unless reopened)

| Item | Basis |
|---|---|
| Meals other than lunch | Inferred (A-001, Q-004) |
| Customer picks dishes per meal (the cook's menu is fixed per day) | Inferred (A-004) |
| Dabba-run kitchens and cook grocery or inventory management | Inferred |
| Multi-city launch (the design stays zone-aware) | Inferred (A-002, Q-004) |
| Third-party logistics aggregator integration | Inferred (Q-008) |

### 3.3 POC vs Full: what changes

**POC objective (Proposed):** prove the end-to-end daily loop and money integrity with real users in one zone. The loop is:

> subscribe → skip / pause → order lock → cook → pickup → deliver → box return → ledger → payout

POC scale is assumed in A-023 and confirmed through Q-014.

| Capability | POC version | Full version (change) |
|---|---|---|
| Platforms | Customer and Cook as a single cross-platform Android build or PWA. Rider on Android. Ops on web | Customer on Android and iOS. Cook and Rider on Android. Store distribution |
| Languages | English and Hindi | Plus regional languages (Q-013) and voice prompts for cooks |
| Discovery | Cooks serving the address zone, filtered by diet | Ranked per BR-04, search, new-cook exposure |
| Billing | One-time payment per cycle | Plus UPI Autopay / e-mandate, retries, dunning |
| Skip / pause / redirect | Full rule engine (BR-01, BR-02, BR-09). Redirect only within the same zone | Cross-zone redirect where a route can serve it |
| Shared subscriptions | Not included | Group plans (CU-08, CU-36..39) |
| Substitution | System proposes a plan and ops approves it (OP-05) | Auto-executed (SY-07). Ops handles leftovers |
| Routing | Ops builds routes in the console (OP-06) | Auto-optimised (SY-19). Ops edits |
| Rider offline | Offline queue for text events, sync status | Plus queued photos, conflict UI, battery and storage handling |
| Boxes | Counts per customer | Tagged box identity, overdue charges (BR-15) |
| Compensation | Ops applies it from the matrix. System suggests fault | Auto-applied (SY-14), dispute workflow |
| Ratings | Captured | Ranking score, fairness rotation |
| Trial abuse | Phone and address matching, ops review | Plus device and payment-instrument matching |
| Alerts | Day board plus SMS or WhatsApp to the ops lead | Escalation chains, predictive ETA alerts |
| Ledger | **Full double-entry ledger** (not simplified) | Same, plus automated settlement matching |
| Payouts | Statement generated. Bank transfer by hand, UTR recorded | Payouts API |
| Tax | Receipts | GST invoices and credit notes per CA advice (Q-019) |

**POC exit criteria** (Proposed, A-023):

1. Four consecutive weeks of operation.
2. KPI POC targets in §1.3 met.
3. Zero capacity breaches.
4. Zero diet violations.
5. ₹0 reconciliation variance.
6. Ops confirms the day runs without WhatsApp groups.

---

## 4. Domain model

### 4.1 Entities

| Entity | Definition | Owner (writer) |
|---|---|---|
| Zone | Delivery area (pin codes or polygon) with its own clock settings | Admin |
| Cook / Kitchen | Home cook and pickup location. One kitchen per cook (A-003) | Ops (onboarding), Cook (profile) |
| Dish | Name, ingredients, diet tags, allergen tags, photo | Cook |
| Weekly menu | One dish (plus optional variants) per working day for a week | Cook |
| Capacity | Daily hard cap, plus optional standby slots | Cook |
| Plan | A cook's offering: day pattern, price per meal, effective date | Cook |
| Subscription | A customer's prepaid purchase of a plan for one cycle (A-007) | Customer / System |
| Meal-day | One scheduled meal for one recipient on one date | System |
| Route | A rider's ordered pickups and drops for one day | Ops / System |
| Box | Reusable steel tiffin owned by Dabba (A-005) | System (ledger of movements) |
| Incident | A recorded failure (types in OP-07) | System / Ops |
| Wallet | Customer credit, split into paid (refundable) and promo (non-refundable) buckets (BR-19) | System |
| Ledger entry | Append-only double-entry record of a money movement | System |
| Payout | A weekly cook (or rider) settlement | Finance |

### 4.2 Meal-day states

`scheduled` → (`skipped` | `paused` | `redirected` | `scheduled`) → `locked` at cut-off → `substituted`? → `prepared` → `picked_up` → (`delivered` | `failed`) → `settled`

Side exits:
- `credited`: BR-02, BR-09, BR-13.
- `skipped_no_credit`: BR-02.

### 4.3 Subscription states

`pending_payment` → `active` → (`paused`) → (`grace` on renewal failure, BR-17) → `completed` | `cancelled`

---

## 5. Daily operating clock

The client stated the order of events. **All times are assumptions (A-008), to be confirmed through Q-015 / Q-004.**

| When | Event | System behaviour |
|---|---|---|
| Thu 18:00 | Menu publish deadline for next week (BR-12) | Reminder to late cooks. Rollover if enabled |
| D-1 21:00 | **Cut-off** for day D (BR-01) | Lock meal-days. Send final counts to cooks. Freeze routes (SY-01, SY-02) |
| D-1 21:00 → D 07:00 | Grace window (BR-02) | Only grace skips allowed |
| D 07:30 | Cook check-in deadline (CK-12) | No check-in → alert and substitution flow |
| D 07:00–10:30 | Cooking | "Can't cook" → emergency substitution |
| D 10:30–11:30 | Pickup window | Kitchen "ready" marks, then rider pickup scans |
| D 12:30 | **Delivery deadline** | Undelivered → incident (SY-12) |
| D 18:00 | Day close | Finalise meal-days. Post the ledger. Escalate open incidents |
| Weekly, Mon | Payout run (BR-18) | Statement for the previous Mon–Sun. Payout by Wed (A-017) |
| Cycle end | Renewal (BR-17) | Credits applied to the renewal |
| Month end | Close (FN-02) | Reconciliation gate |

---

## 6. Business rules

Rule values are assumptions (A-NNN). Every rule is configurable by Admin (AD-03) unless marked **fixed**.

| ID | Rule | Tension heard / basis | Owner (role) | Links |
|---|---|---|---|---|
| **BR-01** | **Standard cut-off.** Skip, pause, redirect and unskip for day D are accepted until the cut-off, and earn a full credit | "Cooks go to the market early" vs "we can't be very strict" (Call) | Ops lead | A-008, Q-015 |
| **BR-02** | **Late cancellation cost.** After the cut-off and until the end of the grace window, a customer may use a limited number of **grace skips**: full credit to the customer, the cook is still paid for the locked meal, and Dabba funds the cost. Beyond the grace allowance or after the grace window: skip allowed, **no credit** | "Someone wakes up with fever" vs "then who pays for the sabzi" (Call). The resolution is Proposed | Founder | A-009, Q-015 |
| **BR-03** | **Guaranteed lunch and substitution.** Every locked meal-day must end as `delivered`, or as `credited` plus compensated. When a cook is unavailable, the substitute search applies (1) hard filters: diet and allergen compatible (BR-13), free or standby capacity (BR-10), routable before the deadline; then (2) ranking: rating, reliability, cuisine and price similarity, rotation (BR-04). The customer never pays more (A-027). No feasible substitute → full credit plus compensation (BR-05) | "Guaranteed lunch every working day", "the system should just handle" (Call) | Founder | A-027 |
| **BR-04** | **Assignment fairness.** Discovery ranking and substitution choice favour well-rated, reliable cooks, while new cooks get guaranteed exposure for an initial period and substitution volume rotates among eligible cooks | "Good cooks should get more orders but new cooks also should get chance" (Call) | Founder | A-032 |
| **BR-05** | **Compensation and fault attribution.** (a) A compensation matrix by failure type and lateness (A-010). (b) Fault is attributed from event timestamps (cook ready, pickup scan, arrival, delivered). When both parties are late, cost is split by delay minutes. Missing evidence → platform fault. (c) The at-fault party bears the cost through payout deduction, within caps (A-011). Cook illness exemption (A-020). Amounts above the cap → Dabba expense | "Customer should get compensated, fairly", "whoever did the mistake should bear the cost", rider vs kitchen blame (Call) | Founder, Ops lead, Delivery lead | A-010, A-011, A-020, Q-016 |
| **BR-06** | **Commission.** A percentage of the cook's price per **delivered** meal. No commission on credited meals. On a substitution, the commission is calculated on the substitute's price | "Commission on every meal" (Call). Basis details Proposed | Founder, Finance lead | A-026, Q-017 |
| **BR-07** | **Trial eligibility.** One free trial per person. "Person" is matched on verified phone, normalised address, device ID and payment instrument. The cook is paid in full for trial meals and Dabba bears the cost | Pilot abuse: one person took the trial four times (Call) | Founder | A-013, Q-007, Q-023 |
| **BR-08** | **Cook price changes.** Cooks set their own prices. A change needs a notice period, applies to new subscriptions and renewals only, and **never** to an active cycle. Ops cannot set cook prices | "They can change their prices, it's their business" (Call) | Founder | A-012, Q-006 |
| **BR-09** | **Pay only for what you get.** Every locked meal-day not delivered, except the no-credit cases of BR-02, becomes **paid credit** at the price paid | "Customer should only pay for what they actually get" (Call) | Founder | — |
| **BR-10** | **Capacity is a hard cap (fixed).** No path (subscribe, unskip, redirect, substitution, ops action) may assign more meals to a cook on a day than declared capacity plus standby slots the cook accepted. There is no override | "We should never push more than that. Bilkul nahi" (absolutely not) (Call) | Ops lead | — |
| **BR-11** | **Working days and holidays.** Working days follow the plan's day pattern. Holidays come from a per-zone calendar and are not charged | "Guaranteed lunch every working day" (Call). Definition open | Ops lead | Q-005 |
| **BR-12** | **Weekly menu.** Published by the deadline, with diet and allergen tags on every dish. A missed deadline rolls the previous menu over, if the cook enabled rollover. Otherwise ops is alerted. Edits after the cut-off for a day need ops approval and an allergen re-check | "Cook puts the menu for the week" (Call) | Ops lead | A-008 |
| **BR-13** | **Diet and allergen safety (fixed).** A meal that conflicts with the recipient's declared diet or allergens is **never** delivered. An unresolved conflict at the cut-off → the meal-day is credited | Allergies (peanut), Jain (Call). The hard rule is Inferred | Founder | — |
| **BR-14** | **Referral reward.** The referrer is rewarded only after the referee's first paid cycle completes. No reward for the same address or device. Monthly cap per referrer | "Some reward, we haven't decided" (Call) | Founder | Q-024 |
| **BR-15** | **Box return.** Box movements are recorded per customer. Overdue boxes trigger a reminder, then a charge. The charge is reversed when the box is returned | "We are losing so many boxes" (Call) | Delivery lead, Finance lead | A-014, Q-009 |
| **BR-16** | **Cancellation and refund.** A customer can cancel anytime from the next cut-off. Remaining paid credit is refunded to source. Promo credit is forfeited. Any box charge is netted off, with consent | Inferred from BR-09 | Finance lead | A-015 |
| **BR-17** | **Renewal failure.** A grace period with reminders. No meal-days are locked while unpaid. Credits are retained for a limited period | Proposed | Finance lead | A-016 |
| **BR-18** | **Cook payout.** Weekly. Payout = Σ(cook price × delivered meals) + (grace-skip and trial meals paid by Dabba) − commission − capped deductions ± approved adjustments. A negative balance carries forward and is never recovered beyond the BR-05 cap | "Cooks get paid weekly" (Call). Formula Proposed | Finance lead | A-017 |
| **BR-19** | **Wallet buckets.** Paid credit is refundable. Promo credit is not refundable and has an expiry. Spend order per A-025. The wallet is closed-loop: usable only for Dabba meals | Proposed | Finance lead | A-025, Q-018 |
| **BR-20** | **Force majeure.** Ops declares an event (heavy rain, strike) for a zone and time window. During it, compensation is borne by Dabba and lateness thresholds relax | Proposed | Ops lead | Q-016 |

---

## 7. Functional requirements

### 7.1 Customer (CU)

| ID | Requirement | Pri | Phase | Basis | Links |
|---|---|---|---|---|---|
| CU-01 | Customer can see the list of home cooks who serve the zone of their selected address | M | POC | Call | — |
| CU-02 | Customer can subscribe to a cook's plan for one cycle by paying the cycle amount in advance | M | POC | Call | A-007 |
| CU-03 | Customer can skip a single meal-day | M | POC | Call | BR-01, BR-02 |
| CU-04 | Customer can pause a date range | M | POC | Call | BR-01, A-018 |
| CU-05 | Customer can redirect one meal-day to another saved address that a route can serve before the deadline | S | POC-lite (same zone only) | Call | BR-01 |
| CU-06 | Customer receives paid credit for every locked meal-day not delivered (except BR-02 no-credit cases) | M | POC | Call | BR-09 |
| CU-07 | Customer can record a diet profile: diet type (veg / egg / non-veg), Jain, allergens | M | POC | Call | BR-13 |
| CU-08 | A group owner can create a shared subscription for flatmates or family with N meals per day | S | FULL | Call | Q-007 |
| CU-09 | A new customer can take one free trial, subject to the eligibility checks | M | POC-lite | Call | BR-07 |
| CU-10 | Customer can refer a friend and earn a reward | C | FULL | Call | BR-14, Q-024 |
| CU-11 | Customer receives compensation for a late, wrong or missing meal without having to argue for it | M | POC-lite | Call | BR-05 |
| CU-12 | Customer can rate a delivered meal (1–5, optional comment) until the end of the next day | S | POC | Call | — |
| CU-13 | Customer can sign up and sign in with a mobile OTP | M | POC | Inferred | — |
| CU-14 | Customer can save multiple addresses, each with a drop-point type (desk / reception / gate / locker) and instructions | M | POC | Inferred ("offices don't allow riders past reception") | — |
| CU-15 | A customer whose address is outside every zone can join a waitlist for that area | S | POC | Inferred | — |
| CU-16 | Cooks who cannot meet the customer's diet profile are hidden by default. Showing them needs an explicit toggle and a warning | M | POC | Inferred | BR-13 |
| CU-17 | Customer can see the remaining slots for a cook, or a "Full" state | M | POC | Inferred | BR-10 |
| CU-18 | Customer can see a cook's weekly menu before subscribing | M | POC | Call | — |
| CU-19 | Customer sees the cycle price breakdown (meals × price − credits applied) before paying | M | POC | Inferred | BR-11 |
| CU-20 | Customer can see a calendar of upcoming meal-days, with the state and the cut-off time of each | M | POC | Inferred | — |
| CU-21 | Customer sees the credit outcome (full / grace / none) before confirming a skip | M | POC | Inferred | BR-01, BR-02 |
| CU-22 | Customer can unskip a meal-day before the cut-off, if the cook has capacity | M | POC | Inferred | BR-10 |
| CU-23 | Customer can use a grace skip after the cut-off and sees the remaining grace balance | M | POC | Proposed | BR-02, A-009 |
| CU-24 | Customer can renew a subscription and sees the renewal price beforehand | M | POC | Inferred | BR-08 |
| CU-25 | Customer can opt into auto-renewal via UPI Autopay / e-mandate | S | FULL | Proposed | BR-17 |
| CU-26 | Customer can cancel a subscription and receive the remaining paid credit as a refund | M | POC | Inferred | BR-16 |
| CU-27 | Customer can switch to another cook at renewal | S | FULL | Inferred | — |
| CU-28 | Customer can join a waitlist for a full cook and is offered the slot when it frees | C | FULL | Proposed | — |
| CU-29 | Customer can see wallet balances (paid and promo) and the transaction history | M | POC | Inferred | BR-19 |
| CU-30 | Customer can choose a refund to source instead of applying credit to the renewal | S | POC | Proposed | BR-19, Q-018 |
| CU-31 | Customer can report an incident on a meal-day within the claim window | M | POC | Inferred | A-029 |
| CU-32 | Customer is told the substitute cook and menu when their meal is substituted | M | POC | Inferred | BR-03 |
| CU-33 | Customer can edit their allergen profile mid-cycle, which re-checks future meal-days | M | POC | Inferred | BR-13 |
| CU-34 | After the cut-off, customer can send a meal to a named colleague at the same drop point instead of skipping it (no credit) | C | FULL | Proposed | BR-02 |
| CU-35 | Customer can apply a recurring skip pattern (e.g. every Friday) for a cycle | C | FULL | Proposed | — |
| CU-36 | Each group member has their own diet profile | S | FULL | Inferred | BR-13, Q-007 |
| CU-37 | A group member can skip their own meal without affecting others. Credit goes to the owner | S | FULL | Inferred | Q-007 |
| CU-38 | A group member can leave the group, which reduces quantity from the next cut-off | S | FULL | Inferred | Q-007 |
| CU-39 | Group members can split the payment | W | — | Proposed | Q-007 |
| CU-40 | Customer can change their phone number after verifying both numbers by OTP | S | FULL | Proposed | — |
| CU-41 | Customer can request account deletion (DPDP Act) | M | FULL | Proposed | NFR-10 |
| CU-42 | Customer can see "picked up" and "arriving" delivery status | C | FULL | Proposed | — |
| CU-43 | Customer can set notification preferences. Non-critical messages are held during quiet hours | S | FULL | Proposed | — |

### 7.2 Cook (CK)

| ID | Requirement | Pri | Phase | Basis | Links |
|---|---|---|---|---|---|
| CK-01 | Cook can publish next week's menu with one dish per working day, by the menu deadline | M | POC | Call | BR-12 |
| CK-02 | Cook can set a daily capacity that the system never exceeds | M | POC | Call | BR-10 |
| CK-03 | Cook can change their price per plan with a future effective date | M | POC | Call | BR-08 |
| CK-04 | Cook can mark planned unavailability for a date range (festival, travel) | M | POC | Call | BR-03 |
| CK-05 | Cook receives the final meal count for day D at the cut-off | M | POC | Call | BR-01 |
| CK-06 | Cook can view a weekly payout statement with line items, commission and deductions (each linked to its incident) | M | POC | Call | BR-18 |
| CK-07 | Cook must tag every dish with ingredients, diet tags and allergen tags before publishing | M | POC | Inferred | BR-13 |
| CK-08 | Cook can copy last week's menu or reuse a dish library | S | POC | Inferred | — |
| CK-09 | Cook can resolve a flagged diet conflict by offering a variant dish for that customer | M | POC | Inferred | BR-13 |
| CK-10 | Cook can declare standby slots per day for substitutions | S | POC | Proposed | BR-03, BR-10 |
| CK-11 | Cook can report same-day unavailability ("can't cook today") with a reason (sick / gas cylinder / power / other) | M | POC | Call | BR-03 |
| CK-12 | Cook can check in each working day to confirm they're cooking | M | POC | Proposed | A-008 |
| CK-13 | Cook can mark a day's meals ready for pickup, with the box count | M | POC | Inferred | BR-05 |
| CK-14 | Cook can accept or decline a substitution request within the response window | M | POC | Inferred | A-019 |
| CK-15 | Cook can see a per-customer prep list with diet and allergen badges | M | POC | Inferred | BR-13 |
| CK-16 | Cook can see today's and this week's earnings, and the payout status with UTR | M | POC | Inferred | — |
| CK-17 | Cook can dispute a deduction with a comment | S | FULL | Proposed | BR-05 |
| CK-18 | Cook can use the app in Hindi (POC) or their regional language (FULL). Daily actions take ≤ 3 taps | S | POC-lite | Inferred | Q-013 |
| CK-19 | Cook can see ratings and reviews received, with customer identity masked | S | FULL | Proposed | — |
| CK-20 | Cook can't reduce capacity below meals already locked. Reducing it below active subscriptions for future days needs ops to move subscribers | M | POC | Inferred | BR-10 |

### 7.3 Rider (RD)

| ID | Requirement | Pri | Phase | Basis | Links |
|---|---|---|---|---|---|
| RD-01 | Rider can see the day's route: ordered pickups (kitchens) followed by drops | M | POC | Call | — |
| RD-02 | Rider can record boxes delivered and empty boxes collected per customer | M | POC-lite (counts) | Call | BR-15 |
| RD-03 | Rider can mark a handover at the address's drop point (desk / reception / gate / locker) | M | POC | Call | — |
| RD-04 | Rider can record any route action with no network connection | M | POC | Call | NFR-04 |
| RD-05 | Every rider action records a device timestamp and a server receive time | M | POC | Inferred | BR-05 |
| RD-06 | Rider app downloads the full route data before the route starts | M | POC | Inferred | NFR-04 |
| RD-07 | Rider sees, per action, whether it is "saved on phone" or "synced" | M | POC | Call ("rider doesn't know if it got marked") | — |
| RD-08 | Rider can confirm pickup per kitchen with meal and box counts. A mismatch is flagged | M | POC | Inferred | BR-05 |
| RD-09 | Rider can attach a photo proof to a drop. A photo is required for reception drops | M | POC | Proposed | — |
| RD-10 | Rider can mark a drop failed with a reason after following the address fallback instruction | M | POC | Inferred | — |
| RD-11 | Rider can report a problem (spill, damage, wrong count, vehicle) with a photo | M | POC | Inferred | BR-05 |
| RD-12 | Rider can call the customer through a masked number | S | FULL | Proposed | NFR-10 |
| RD-13 | Rider's location is shared with ops while on route and online | S | FULL | Proposed | — |
| RD-14 | Rider can sign in on another device and resume the route without losing synced events | M | POC | Inferred | — |

### 7.4 Ops (OP)

| ID | Requirement | Pri | Phase | Basis | Links |
|---|---|---|---|---|---|
| OP-01 | Ops can see a day board per zone: meal-days by state, cook status, rider progress and last sync, open incidents. Refreshes every ≤ 30 s | M | POC | Call | A-022 |
| OP-02 | Ops receives proactive alerts (catalogue §7.8) on the console and the ops lead's phone | M | POC-lite | Call | A-024 |
| OP-03 | Ops can manually reassign, credit, compensate, change a meal-day or mark it delivered, with a mandatory reason code | M | POC | Inferred | NFR-12 |
| OP-04 | Ops can onboard and manage cooks: KYC, bank verification, FSSAI number, kitchen location, diet capabilities | M | POC-lite (manual verification) | Inferred | Q-011 |
| OP-05 | Ops can approve a system-proposed substitution plan in one action | M | POC | Inferred | BR-03 |
| OP-06 | Ops can build and edit rider routes | M | POC | Inferred | — |
| OP-07 | Ops can log and resolve incidents by type: late, missing, wrong meal, diet violation, damaged, cook no-show, rider no-show, box loss, customer unreachable | M | POC | Inferred | BR-05 |
| OP-08 | Ops can apply compensation from the matrix, with the suggested at-fault party shown | M | POC | Inferred | BR-05 |
| OP-09 | Ops can see a Customer 360: subscriptions, calendar, wallet, incidents, boxes, messages | M | POC | Inferred | — |
| OP-10 | Ops can see a Cook 360 and a Rider 360: capacity, menus, reliability, incidents, payouts | M | POC | Inferred | — |
| OP-11 | Ops can declare zone holidays and force-majeure windows | M | POC | Inferred | BR-11, BR-20 |
| OP-12 | Ops must acknowledge an alert within its SLA, or it escalates to the next on-call person | S | FULL | Proposed | — |
| OP-13 | Ops can claim an incident so that only one agent acts on it | S | FULL | Proposed | — |
| OP-14 | Ops can review suspected duplicate trials before they are allowed or blocked | M | POC | Inferred | BR-07 |
| OP-15 | Ops can review customers whose claims exceed the per-customer threshold | S | FULL | Proposed | A-030 |
| OP-16 | The ops lead can decide a cook's or rider's deduction dispute | S | FULL | Proposed | BR-05 |
| OP-17 | Ops can view the daily summary: scheduled, delivered, late, missed, substitutions, incidents by fault | M | POC | Inferred | — |
| OP-18 | Ops can onboard and manage riders: ID, licence, bank, zone | M | POC-lite | Inferred | Q-008 |

### 7.5 Finance (FN)

| ID | Requirement | Pri | Phase | Basis | Links |
|---|---|---|---|---|---|
| FN-01 | Every money movement is recorded in an append-only double-entry ledger, linked to its source event | M | POC | Call ("every rupee") | NFR-07 |
| FN-02 | Finance can run a month-end close that is blocked until variance = ₹0 or every difference has an approved adjustment | M | POC | Call | — |
| FN-03 | The system generates a weekly payout statement per cook | M | POC | Call | BR-18 |
| FN-04 | Finance can prepare a payout batch that needs approval by a second role before execution | M | POC | Proposed | §2.3 |
| FN-05 | Finance can record a manual bank payout with its UTR (POC). Payouts run through the API (FULL) | M | POC-lite | Inferred | — |
| FN-06 | Finance can match gateway settlements and fees against the ledger, with unmatched items in an exceptions queue | M | POC-lite (CSV import) | Inferred | — |
| FN-07 | Finance can refund to source, with a fallback to the customer's bank account when the source fails | M | POC-lite (fallback by hand) | Inferred | BR-16 |
| FN-08 | Finance can record a chargeback with its evidence pack and suspend the subscription | S | FULL | Proposed | — |
| FN-09 | Finance can post a correction only as a reversal plus a new entry, approved by a second role | M | POC | Proposed | NFR-07 |
| FN-10 | Finance can see the customer-liability roll-forward: opening + receipts − recognised − refunds = closing | M | POC | Inferred | — |
| FN-11 | The system issues GST invoices and credit notes per the CA's advice | M | FULL | Inferred | Q-019 |
| FN-12 | Finance can export the ledger to the client's accounting tool | S | FULL | Proposed | Q-010 |
| FN-13 | Payments received but not yet settled at period end show as in transit, not as a variance | M | POC | Inferred | — |

### 7.6 Admin (AD)

| ID | Requirement | Pri | Phase | Basis | Links |
|---|---|---|---|---|---|
| AD-01 | Admin can define zones by pin codes or polygon | M | POC | Inferred | Q-004 |
| AD-02 | Admin can set the cut-off, grace window, check-in time, pickup window and delivery deadline per zone | M | POC | Inferred | A-008 |
| AD-03 | Admin can change business-rule parameters, which are versioned with an effective date and never applied retroactively to locked days | M | POC-lite (config, no UI) | Proposed | — |
| AD-04 | Admin can set the commission rate globally, and override it per cook | M | POC-lite | Inferred | BR-06 |
| AD-05 | Admin can set the compensation matrix and deduction caps | M | POC-lite | Inferred | BR-05 |
| AD-06 | Admin can toggle features per zone (e.g. auto-substitution) | S | FULL | Proposed | — |
| AD-07 | Admin can view the KPI dashboard (§1.3) | S | FULL | Inferred | Q-020 |
| AD-08 | Admin can view cohort reports: trial → paid, renewal, churn reasons | S | FULL | Proposed | — |
| AD-09 | Admin can view cook economics: utilisation, price trend, earnings distribution | C | FULL | Proposed | — |
| AD-10 | Admin can create promo codes with budget, expiry and eligibility | C | FULL | Proposed | — |
| AD-11 | Admin can view box-loss and incident trends by zone, rider and cook | S | FULL | Proposed | BR-15 |

### 7.7 System (SY)

| ID | Requirement | Pri | Phase | Basis | Links |
|---|---|---|---|---|---|
| SY-01 | At the cut-off, the system locks day D's meal-days and creates per-cook production orders. Re-running it creates no duplicates | M | POC | Inferred | BR-01 |
| SY-02 | At the cut-off, the system creates per-route manifests | M | POC | Inferred | — |
| SY-03 | The system enforces the capacity cap atomically on every assignment path | M | POC | Call | BR-10 |
| SY-04 | On menu publish, the system checks every dish against each subscriber's diet profile and flags conflicts to the cook and ops | M | POC | Inferred | BR-13 |
| SY-05 | At the cut-off, the system credits any meal-day with an unresolved diet conflict and notifies the customer | M | POC | Inferred | BR-13 |
| SY-06 | When a substitution trigger fires, the system finds and ranks feasible substitutes per BR-03 | M | POC | Call | BR-03 |
| SY-07 | The system executes the best substitution plan without ops approval | S | FULL | Proposed | BR-03 |
| SY-08 | The system holds a capacity slot for the customer during checkout for the hold time | M | POC | Inferred | A-019 |
| SY-09 | The system activates a subscription exactly once per confirmed payment, whether through webhook or polling | M | POC | Inferred | — |
| SY-10 | The system automatically refunds a duplicate payment or a payment that arrives after cancellation | M | POC | Inferred | — |
| SY-11 | The system posts ledger entries for every money event using the posting rules in §7.9 | M | POC | Inferred | FN-01 |
| SY-12 | The system raises an incident automatically on a delivery-deadline breach or a missed cook check-in | M | POC | Call | — |
| SY-13 | The system suggests the at-fault party for an incident from the event timeline | M | POC | Call | BR-05 |
| SY-14 | The system applies compensation automatically per the matrix, with exceptions sent to ops | S | FULL | Proposed | BR-05 |
| SY-15 | The system flags suspected duplicate trials using phone and address (POC), plus device and payment instrument (FULL) | M | POC-lite | Call | BR-07 |
| SY-16 | The system calculates a cook ranking score from rating and reliability | S | FULL | Call | BR-04 |
| SY-17 | The system forecasts committed meals vs capacity and standby for the next 7 days, and alerts on a low buffer | S | FULL | Proposed | A-031 |
| SY-18 | The system sends each notification on its primary channel and falls back to a secondary channel on failure | M | POC-lite | Inferred | Q-013 |
| SY-19 | The system generates optimised routes from pickup windows, drop deadlines and rider capacity | S | FULL | Proposed | — |
| SY-20 | A reconciler job resolves payments that have been pending for more than 5 minutes against the gateway | M | POC | Inferred | — |
| SY-21 | The system accepts offline rider events with idempotency keys and flags conflicting events to ops | M | POC | Inferred | NFR-04 |
| SY-22 | The system rejects or flags device timestamps outside the route window or in the future | M | POC | Inferred | — |
| SY-23 | The system sends box-overdue reminders and applies box charges per BR-15 | S | FULL | Proposed | BR-15 |
| SY-24 | The system rotates substitution volume among eligible cooks | S | FULL | Call | BR-04 |

### 7.8 Alert catalogue (for OP-02)

The thresholds are assumptions (A-024).

| Alert | Trigger | Severity | Phase |
|---|---|---|---|
| Cook not checked in | No check-in by the check-in deadline on a day with locked meals | High | POC |
| Cook unavailable | CK-11 pressed | High | POC |
| Substitution unresolved | Meals without a feasible substitute 15 min after the trigger | Critical | POC |
| Kitchen not ready | Not marked ready by the pickup start + 10 min | Medium | POC |
| Rider not started | Route not started by the planned start + 10 min | High | POC |
| Rider silent | No sync for 20 min during a route (shows the last known stop; may just be a basement) | Medium | POC |
| Deadline missed | A meal-day is undelivered at the deadline | High | POC |
| Diet conflict open | A conflict is unresolved 12 h before the cut-off | High | POC |
| Diet violation reported | Any diet-violation incident | Critical (pages the ops lead) | POC |
| Deadline at risk | Projected ETA is past the deadline | High | FULL |
| Capacity buffer low | Zone standby below the A-031 threshold for tomorrow | Medium | FULL |
| Renewals failing | Gateway failure rate > 5% in 1 h | Medium | FULL |
| Payout failure | A payout is returned or fails | Medium | FULL |

### 7.9 Ledger posting rules (outline, Proposed)

These are the minimum events. The chart of accounts is finalised with the Finance lead.

| Event | Debit | Credit |
|---|---|---|
| Customer payment captured | Gateway Clearing | Customer Advance (liability) |
| Meal delivered | Customer Advance | Cook Payable (cook price − commission) and Commission Revenue |
| Meal credited (BR-09) | Customer Advance | Customer Paid Credit |
| Grace skip (BR-02) | Customer Advance → Customer Paid Credit, **and** Goodwill Expense → Cook Payable (net of commission) and Commission Revenue | |
| Trial meal | Trial Expense | Cook Payable |
| Compensation (promo credit) | Compensation Expense | Customer Promo Credit |
| Deduction from a cook | Cook Payable | Compensation Recovery (contra-expense) |
| Substitution price difference | Substitution Expense | Cook Payable |
| Refund to source | Customer Paid Credit | Refunds Payable → Gateway Clearing |
| Gateway settlement | Bank and Gateway Fees | Gateway Clearing |
| Cook payout | Cook Payable | Bank |
| Box charge / reversal | Customer Paid Credit | Box Charges (reversed on return) |

---

## 8. Edge cases and expected behaviour

### 8.1 Subscription, payment and renewal

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-01 | Gateway charged the customer, but the app crashed or the webhook was delayed | Activated by webhook or the reconciler. Never two subscriptions. Never "paid with no subscription" for more than 5 min | SY-09, SY-20 | POC |
| E-02 | Customer pays twice for the same cycle | Second payment auto-refunded. Ledger shows the receipt and the refund | SY-10 | POC |
| E-03 | Subscribes after the cut-off for "tomorrow" | Earliest start = the next day whose cut-off hasn't passed. Shown before payment | CU-19 | POC |
| E-04 | Start date is a holiday | Starts the next working day. Holidays are excluded from the price | BR-11 | POC |
| E-05 | Cook becomes full while the customer is paying | Slot held for the hold time. Hold expired and slot gone → payment blocked, or auto-refunded if already captured | SY-08 | POC |
| E-06 | Cook raises their price mid-cycle | Active cycle unchanged. Renewal shows the new price with a notice | BR-08 | POC |
| E-07 | Renewal payment fails | Grace period. No meal-days locked while unpaid. Credits retained | BR-17 | POC |
| E-08 | Cook leaves the platform mid-cycle | Customer offered a substitute cook at the same price, or a refund of the remaining meals | BR-03, BR-16 | POC-lite |
| E-09 | Customer moves outside every zone | Cancel with refund of the remaining paid credit. Waitlist for the new area | CU-15, BR-16 | POC |
| E-10 | Refund to source fails (expired card, closed UPI) | Status `refund_pending_bank`. Bank details collected. Finance pays and records it | FN-07 | POC-lite |
| E-11 | Chargeback on meals that were delivered | Subscription suspended. Evidence pack of timestamps and photos | FN-08 | FULL |

### 8.2 Skip, pause and redirect

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-12 | Skip submitted exactly at the cut-off | Server time decides. A request started before the cut-off and received within 60 s of it is honoured (A-019) | BR-01 | POC |
| E-13 | Skip, unskip and skip again before the cut-off | The state at the cut-off wins. Credited once. Every toggle audited | NFR-12 | POC |
| E-14 | Fever at 06:30 with grace skips left | Grace skip: the customer gets full credit, the cook is still paid, Dabba expense | BR-02 | POC |
| E-15 | Fever, but no grace skips left or the grace window is over | Skip allowed with no credit. "Send to colleague" offered (FULL) | BR-02, CU-34 | POC |
| E-16 | Pause overlaps days already skipped | No double credit | BR-09 | POC |
| E-17 | Pause runs past the cycle end | Remaining days carry into the renewal and are excluded from its price | CU-04 | POC |
| E-18 | Pause with no end date | Auto-resume after the maximum pause, with a reminder the day before | A-018 | POC |
| E-19 | Redirect to an address no route can serve | Blocked with a reason. Skip suggested instead | CU-05 | POC |
| E-20 | Redirect to an office that blocks riders at reception | That address's drop-point instructions apply. Photo required | RD-09 | POC |
| E-21 | Unskip after the cut-off | Allowed only if the cook has a free slot **and** accepts. Otherwise refused | BR-10 | FULL |
| E-22 | Redirect changed after the route was frozen | Refused, unless ops overrides and a route can serve it | OP-03 | POC |
| E-23 | A pause makes a cook's committed count drop after the cook has shopped | Can't happen: pauses obey the cut-off. Grace skips are paid to the cook | BR-01, BR-02 | POC |

### 8.3 Diet and allergen

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-24 | Next week's menu has peanuts and a subscriber is peanut-allergic | Flagged at publish. Cook offers a variant, or the meal-day is credited at the cut-off. **Never sent** | SY-04, SY-05 | POC |
| E-25 | Cook changes a dish after the cut-off (ingredient unavailable) | Needs ops approval. Allergen re-check. A conflicting change is blocked or credited | BR-12 | POC |
| E-26 | No Jain-capable substitute | Search adjacent zones if routable. Otherwise credit plus compensation | BR-03 | POC |
| E-27 | Customer adds an allergy after the cut-off for tomorrow | Re-check. A conflict is credited (the cook is still paid). Ops is notified | CU-33, BR-13 | POC |
| E-28 | Allergic reaction reported after delivery | Critical incident, ops lead paged, the dish is suspended pending review, full refund plus compensation | BR-05, BR-13 | POC |
| E-29 | Group members with different diets | Separate per-member meals on the prep list and box labels | CU-36 | FULL |
| E-30 | A dish has no allergen tags | Menu cannot be published | CK-07 | POC |

### 8.4 Cook capacity and availability

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-31 | Cook cuts capacity below active subscriptions | Blocked for locked days. For future days, ops moves customers with their consent | CK-20 | POC |
| E-32 | Two customers take the last slot at the same instant | Exactly one succeeds. The other is told immediately | SY-03 | POC |
| E-33 | Planned festival leave | Customers notified ≥ 48 h ahead with substitute details, or offered a pause | CK-04 | POC |
| E-34 | "Can't cook" at 09:30 while preparing | Emergency substitution from standby slots. Shortfall → credit plus compensation. Cook-illness exemption applies (A-020) | BR-03, BR-05 | POC |
| E-35 | Cook doesn't check in and can't be reached | Alert at the check-in deadline. Substitution starts 30 min later | SY-12 | POC-lite |
| E-36 | Many cooks off for the same regional festival | Ops declares a zone holiday or reduced-service day. Customers credited. Not counted as a guarantee breach | OP-11, BR-11 | POC |
| E-37 | Kitchen hands over fewer meals than the manifest | Rider flags the mismatch. Missing incident with kitchen fault. Substitute only if the deadline allows | RD-08 | POC |
| E-38 | Substitute cook accepts and then fails too | Second-round substitution. Then credit plus compensation. Reliability penalty for the substitute | BR-03 | POC |
| E-39 | No cook declares standby capacity in a zone | Buffer-low alert. Ops recruits standby cooks | SY-17 | FULL |

### 8.5 Delivery and rider

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-40 | No network in the IT-park basement | Action saved on the phone, UI not blocked, syncs later. Never needs re-marking | RD-04, RD-07 | POC |
| E-41 | Rider's phone dies mid-route | Rider-silent alert. Rider signs in on another device. Ops can mark with proof and a reason | RD-14, OP-03 | POC |
| E-42 | An offline event conflicts with an ops manual mark | The physical event with the earlier device time wins. The conflict is shown to ops and audited | SY-21 | POC |
| E-43 | Rider's device clock is wrong | Server records both times and flags or clamps out-of-window times | SY-22 | POC |
| E-44 | Rider no-show | Not-started alert. Ops reassigns the route. Fault: rider | BR-05 | POC |
| E-45 | One kitchen is late on a multi-kitchen route | Rider waits up to the wait limit (A-019), then continues. Late meals go on a second run. Fault: kitchen | BR-05 | POC-lite |
| E-46 | Two customers' boxes are swapped | Wrong-meal incident. Diets differ → Critical. Rider fault unless labels were missing | BR-05, BR-13 | POC |
| E-47 | Spill or damage in transit | Rider reports with a photo. Customer credited. Fault by cause (packing → kitchen, handling → rider) | RD-11 | POC |
| E-48 | Heavy rain or a strike | Ops declares force majeure. Dabba bears compensation | BR-20 | POC |
| E-49 | "Not received" claim while delivery proof exists | Ops reviews the photo and time. Goodwill credit or decline. Repeat claims flagged | OP-15 | POC-lite |
| E-50 | Reception closed or refuses the meal | Address fallback, then call the customer, then `failed` with a reason. Fault depends on whether the instructions were accurate | RD-10 | POC |

### 8.6 Boxes

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-51 | Boxes not returned for the overdue period | Reminder, then a charge. Reversed on return | BR-15 | FULL |
| E-52 | Customer cancels while holding boxes | Final pickup scheduled. Any charge netted from the refund, with consent | BR-16 | FULL |
| E-53 | Box returned damaged | Marked damaged and retired. Charge per policy (Q-009) | BR-15 | FULL |
| E-54 | Kitchen runs out of boxes | Low-stock alert. Top-up on the next route | AD-11 | FULL |

### 8.7 Compensation and attribution

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-55 | Kitchen and rider both late | Cost split by delay minutes, within caps | BR-05 | POC |
| E-56 | Timestamps missing (never synced) | Platform fault. Nobody is penalised without evidence | BR-05 | POC |
| E-57 | Deductions exceed the cook's weekly payout | Capped. The excess is Dabba expense. Never recovered from the cook beyond the cap | BR-05, BR-18 | POC |
| E-58 | Cook disputes a deduction | Ops lead decides. If upheld, a reversal entry appears in the next statement | CK-17, OP-16 | FULL |
| E-59 | Customer claims compensation repeatedly | Above the per-customer cap → manual review | OP-15, A-030 | FULL |

### 8.8 Trials, referrals and fraud

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-60 | Same person, new phone number, same flat | Address match → review queue | SY-15, OP-14 | POC-lite |
| E-61 | Same person, new phone, different address, same card or UPI | Payment-instrument match → blocked | SY-15 | FULL |
| E-62 | Flatmates each want a trial | **Client decision** (Q-007): one per address, or per person with review | BR-07 | POC |
| E-63 | Self-referral with a second number | Blocked on device or address match | BR-14 | FULL |
| E-64 | Referee cancels during their first paid cycle | No reward | BR-14 | FULL |

### 8.9 Finance and ledger

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-65 | Paid on the 31st, settled on the 2nd | In Gateway Clearing. Reported as in transit, not as a variance | FN-13 | POC |
| E-66 | Gateway fees deducted at settlement | Fee posted when matched. Net vs gross reconciled | FN-06 | POC-lite |
| E-67 | Cook payout bounces | Payable restored. Cook told to fix bank details. Retried next run | FN-05 | POC |
| E-68 | Refund and promo credit in the same cycle | Separate buckets. Promo never refunded as cash | BR-19 | POC |
| E-69 | Commission rounding over 22 meals | Per-line rounding, half-up. Statement total = Σ lines | NFR-07 | POC |
| E-70 | A correction is needed | Reversal plus new entry, maker-checker. No edits or deletes | FN-09 | POC |
| E-71 | A rule value changes mid-month | Each meal-day uses the version effective on its date | AD-03 | POC-lite |
| E-72 | Pilot customers carry advance balances into the new system | Opening balances imported as ledger entries, with a migration reconciliation | Q-021 | POC |

### 8.10 Identity, data and ops

| # | Scenario | Expected behaviour | Links | Phase |
|---|---|---|---|---|
| E-73 | Deletion request with an active subscription and credit | Cancel and refund first. Then anonymise PII and retain financial records | CU-41 | FULL |
| E-74 | Rider needs to call the customer | POC: the rider sees the number. FULL: masked calling | RD-12 | POC-lite |
| E-75 | Two ops agents act on the same incident | First claim wins. The other agent sees it as read-only | OP-13 | FULL |
| E-76 | The lock job fails or runs twice | Idempotent. Alert on failure. Safe to re-run | SY-01 | POC |
| E-77 | Platform outage during the delivery window | Riders keep working offline. Ops falls back to the printed manifest (generated at the cut-off) | NFR-04, Q-022 | POC |

---

## 9. Non-functional requirements

Values are assumptions (A-022), confirmed through Q-020 / Q-022.

| ID | Area | POC | Full |
|---|---|---|---|
| NFR-01 | Availability in the critical window 06:00–14:00 IST | Monitored, best effort | 99.9% in the window, 99.5% overall |
| NFR-02 | API p95 latency | < 800 ms | < 300 ms |
| NFR-03 | Volume | 150 meals/day | 2,000 meals/day at launch, designed for 20,000 |
| NFR-04 | Offline rider operation | Text events work with zero connectivity | Plus photos and route cache |
| NFR-05 | Sync after reconnect | < 60 s | < 15 s |
| NFR-06 | Alert latency (trigger → ops notified) | < 2 min | < 30 s |
| NFR-07 | Financial integrity: append-only ledger, the money event and its business event committed together, integer paise, half-up rounding per line | ✔ | ✔ plus a daily integrity check |
| NFR-08 | Capacity enforced at the database level (no oversell under concurrency) | ✔ | ✔ |
| NFR-09 | Security: TLS, encryption at rest, RBAC (§2.3), 2FA for the ops console, secrets in a vault, no card data stored | ✔ (2FA may wait) | ✔ plus a pen-test before launch |
| NFR-10 | Privacy (DPDP Act 2023): consent, deletion, PII masking in logs, minimal PII for riders and cooks | Consent and masking | Full, with a grievance process |
| NFR-11 | Wallet stays closed-loop (no cash-out of promo credit) | ✔ | ✔ plus legal sign-off (Q-018) |
| NFR-12 | Audit trail of who, what and when for every state change and override. Financial records kept for the statutory period | ✔ | ✔ |
| NFR-13 | Languages | English and Hindi | Plus regional languages (Q-013) |
| NFR-14 | Accessibility: WCAG 2.1 AA for the customer app and ops console | Basic | AA |
| NFR-15 | Observability: structured logs, metrics, business monitors (meals locked vs delivered) | Logs and metrics | Plus tracing and on-call |
| NFR-16 | Backup and DR | Daily backup | PITR. RPO ≤ 5 min, RTO ≤ 1 h |
| NFR-17 | Devices: Android 9+ on 2 GB RAM for cooks and riders. Current and previous iOS version for customers | ✔ | ✔ |
| NFR-18 | Support hours and outage process | To define (Q-022) | To define |

---

## 10. Integrations

| Integration | Purpose | Data flow | POC | Full |
|---|---|---|---|---|
| Payment gateway | Collections, refunds | Both ways (webhooks in) | One-time payments | Plus Autopay / e-mandate |
| Payouts provider | Cook (and rider) payouts | Out, plus status in | Manual, UTR recorded | API |
| Bank verification | Penny-drop for payees | Out / in | Manual | API |
| Maps / geocoding | Addresses, zones, routes, ETA | Out / in | Geocode and zone check | Plus optimisation and ETA |
| SMS / WhatsApp Business | OTP, notifications | Out | ✔ | ✔ plus templates |
| Push (FCM / APNs) | App notifications | Out | ✔ | ✔ |
| Call masking | Rider ↔ customer calls | Both | — | ✔ |
| Accounting tool | Ledger export | Out | CSV | Native format (Q-010) |

The specific providers are chosen later and recorded as an ADR.

---

## 11. Data migration

The pilot's data has to be moved in. This is an open question (Q-021).

| Data | Source (expected) | Handling |
|---|---|---|
| Active subscribers and addresses | Pilot sheets / WhatsApp | Import with consent. Re-verify phone by OTP |
| Advance balances and credits | Finance sheet | Opening ledger entries, reconciled to the sheet before go-live (E-72) |
| Cooks, capacities, prices | Ops sheet | Import. Cooks confirm on first login |
| Boxes outstanding | Delivery records | Opening box ledger per customer |

---

## 12. Assumptions

Every assumption is **unconfirmed** and is checked through the linked question.

| A | Assumption | Used by | Confirm via |
|---|---|---|---|
| A-001 | Lunch only, on working days only | §3.2, BR-11 | Q-004 |
| A-002 | Single city at launch | §3.2 | Q-004 |
| A-003 | One kitchen per cook | §4.1 | Q-011 |
| A-004 | A cook serves the same dish to all their subscribers on a day, except diet variants | §3.2, CK-09 | Q-004 |
| A-005 | Steel boxes are owned by Dabba | BR-15 | Q-009 |
| A-006 | Riders use the Dabba rider app, whatever their employment model | §7.3 | Q-008 |
| A-007 | A cycle is 30 days from the start date, not a calendar month | CU-02 | Q-003 |
| A-008 | Clock defaults: menu deadline Thu 18:00. Cut-off D-1 21:00. Grace window until D 07:00. Check-in by 07:30. Pickup 10:30–11:30. Delivery deadline 12:30. All IST | §5, BR-01, BR-12 | Q-015, Q-004 |
| A-009 | 2 grace skips per cycle. Full credit. Cook paid. Funded by Dabba | BR-02 | Q-015 |
| A-010 | Compensation matrix: ≤ 15 min late → none. 15–45 min → 50% of meal price as credit. > 45 min, missing or wrong → 100% credit plus a goodwill promo credit (amount to be decided). Diet violation → 100% refund plus goodwill (amount to be decided) | BR-05 | Q-016 |
| A-011 | Deduction caps: at most 1 meal value per incident and 10% of the weekly payout | BR-05 | Q-016 |
| A-012 | Cook price-change notice: 7 days | BR-08 | Q-006 |
| A-013 | Trial = 2 meals. Matching signals as in BR-07 | BR-07 | Q-023 |
| A-014 | Box reminder after 3 working days. Charge after 7. Charge amount to be decided | BR-15 | Q-009 |
| A-015 | Refund to source within 7 working days of cancellation | BR-16 | Q-010 |
| A-016 | Renewal grace of 3 days. Credits retained for 90 days | BR-17 | Q-018 |
| A-017 | Payout week Mon–Sun, paid by Wednesday | BR-18 | Q-003 |
| A-018 | Maximum pause of 30 days per cycle | CU-04 | Q-015 |
| A-019 | Timers: checkout hold 10 min. Substitute response 15 min. Rider wait at a late kitchen 10 min. Cut-off tolerance 60 s | SY-08, CK-14, E-12, E-45 | Q-015 |
| A-020 | Cook illness exemption: the first 2 illness dropouts per month carry no deduction | BR-05 | Q-016 |
| A-021 | KPI targets in §1.3 | §1.3 | Q-020 |
| A-022 | NFR values in §9. Day-board refresh ≤ 30 s | §9, OP-01 | Q-020, Q-022 |
| A-023 | POC: 1 zone, ≤ 10 cooks, ≤ 150 subscribers, ≤ 5 riders, with the exit criteria in §3.3 | §3.3 | Q-014 |
| A-024 | Alert thresholds in §7.8 | OP-02 | Q-016 |
| A-025 | Promo credit is spent before paid credit | BR-19 | Q-018 |
| A-026 | Commission only on delivered meals, calculated on the cook who actually cooked | BR-06 | Q-017 |
| A-027 | On substitution, the customer never pays more. Dabba absorbs any price difference | BR-03 | Q-003 |
| A-028 | Cook prices include any applicable taxes | FN-11 | Q-019 |
| A-029 | Customers can report an incident up to 2 h after the delivery deadline | CU-31 | Q-016 |
| A-030 | Compensation cap of 3 meal values per customer per cycle before manual review | OP-15 | Q-016 |
| A-031 | Zone standby buffer alert below 10% of committed meals | SY-17 | Q-001 |
| A-032 | New-cook exposure for the first 4 weeks. Low-rating review threshold: average < 3.5 over the last 20 meals | BR-04 | Q-020 |

---

## 13. Open questions

All questions are logged in [`../open-questions.md`](../open-questions.md). Q-001 to Q-014 are questions 1–14 of the short plan, in the same order.

| Q | Question (short) | Owner (role) | Blocks |
|---|---|---|---|
| Q-001 | Cooks at launch: 15 or 50? | Founder | Capacity, buffer, routing |
| Q-002 | Timeline and budget | Founder | Phasing |
| Q-003 | Pricing model: price guidance, delivery fee, cycle definition | Founder, Finance lead | SUB, FIN |
| Q-004 | City, zones, meal types, delivery window | Founder, Ops lead | §5, AD-01 |
| Q-005 | Definition of a working day and holidays | Ops lead | BR-11 |
| Q-006 | Cook price change during an active subscription | Founder | BR-08 |
| Q-007 | Shared-subscription mechanics, including trials for flatmates | Founder | CU-08, BR-07 |
| Q-008 | Rider model | Delivery lead | §7.3, FIN |
| Q-009 | Box loss: deposit, charge, tracking | Delivery lead, Finance lead | BR-15 |
| Q-010 | Payment gateway, refund method, invoicing entity | Finance lead | FN-07, FN-12 |
| Q-011 | Cook compliance: FSSAI, KYC level | Founder | OP-04 |
| Q-012 | Pilot data handover | Founder | §11 |
| Q-013 | Notification channels and languages | Ops lead | SY-18, NFR-13 |
| Q-014 | Must all four apps ship at launch? POC scope and zone | Founder | §3.3 |
| Q-015 | Cut-off time, grace window, grace-skip count and funding, pause limit, timers | Founder, Ops lead | BR-01, BR-02 |
| Q-016 | Compensation matrix, deduction caps, illness exemption, claim window, alert thresholds | Founder, Ops lead, Delivery lead | BR-05, BR-20 |
| Q-017 | Commission rate and basis | Founder, Finance lead | BR-06 |
| Q-018 | Wallet: closed-loop status, refundability, credit expiry | Finance lead | BR-19 |
| Q-019 | GST / TCS treatment of meals sold through the platform (CA opinion) | Finance lead | FN-11 |
| Q-020 | Success metrics and targets | Founder | §1.3, §9 |
| Q-021 | Pilot data migration: subscribers, balances, cooks, boxes | Founder, Finance lead | §11 |
| Q-022 | Support hours and outage fallback process | Ops lead | NFR-18 |
| Q-023 | Trial size and who funds trial meals | Founder | BR-07 |
| Q-024 | Referral reward type and amount | Founder | BR-14 |

---

## 14. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Guarantee without spare capacity | Missed meals, broken promise | Standby slots (CK-10), buffer alert (SY-17), force majeure (BR-20) |
| Flexibility pushes cost onto cooks | Cook churn, as in the pilot | Cook paid for every locked meal (BR-02) |
| Allergen incident | Health harm, reputation | BR-13 hard rule, SY-04/05, labels, Critical alert |
| Money mismatch | Losses, audit findings | Ledger from the POC (FN-01), close gate (FN-02), maker-checker |
| Rider app unusable in dead zones | Wrong statuses, disputes | NFR-04, tested in a real basement |
| Cook digital literacy | Missed menus and check-ins | CK-18, WhatsApp fallback (SY-18), ops-assisted onboarding |
| Regulation (wallet, tax, food safety) | Penalties, rework | Q-018, Q-019, Q-011 resolved before Full |
| Scope (four apps plus finance) vs timeline | Delay | POC-first phasing (§3.3) |

---

## 15. Traceability: call → requirements

| What was said on the call | Requirements |
|---|---|
| Find a cook nearby and subscribe monthly, paid in advance | CU-01, CU-02, CU-18, SY-09 |
| Skip, pause, send to another office, "as long as they tell us in time" | CU-03..05, CU-20..23, BR-01 |
| Fever case / "who pays for the sabzi" | BR-02, CU-23 |
| "Customer should only pay for what they actually get" | BR-09, CU-06, CU-29 |
| Allergies (peanut), Jain | CU-07, CU-16, CK-07, BR-13, SY-04/05 |
| Flatmates or a family on one subscription | CU-08, CU-36..39 |
| Weekly menu and capacity, "never push more" | CK-01, CK-02, CK-20, BR-10, SY-03 |
| Guaranteed lunch every working day | BR-03, BR-11 |
| Sick, gas cylinder, festival → "system should just handle" | CK-04, CK-11, SY-06/07, OP-05 |
| Cooks paid weekly. They set their own prices | CK-03, CK-06, BR-08, BR-18, FN-03 |
| Multi-kitchen pickup before lunch | RD-01, RD-08, OP-06, SY-19 |
| Steel boxes lost | RD-02, BR-15, SY-23 |
| Offices don't allow riders past reception | CU-14, RD-03, RD-09 |
| No network in the basement, app hangs | RD-04..07, SY-21, NFR-04 |
| Commission on every meal | BR-06 |
| Free trial taken four times | CU-09, BR-07, SY-15, OP-14 |
| Referral reward | CU-10, BR-14 |
| Fair compensation, at-fault party pays, rider vs kitchen blame | CU-11, BR-05, RD-05, SY-13 |
| Ratings, with fairness for new cooks | CU-12, BR-04, SY-16, SY-24 |
| Know before the customer calls. Replace WhatsApp | OP-01, OP-02, §7.8 |
| Books must tally to every rupee | FN-01..13, §7.9 |
| Apps for customer, cook, rider and ops | §2.2 |

---

## 16. Next steps (FDE)

1. `/client-update recap` drafting Q-001 to Q-024, then a 90-minute validation session with all four stakeholders.
2. File the transcript under `docs/00-client-inputs/` with a dated name (human action).
3. Collect the pilot artefacts (Q-012, Q-021).
4. Close BR-01 to BR-10 first: they drive the data model and the ledger. Log each answer as a `D-NNN`.
5. `/ba-phase-review docs/02-brd/requirement-brd.md`, then `/brd-module-splitter`.
6. Spikes before the POC build:
   - offline sync in a real basement;
   - atomic capacity reservation;
   - ledger plus gateway reconciliation.
