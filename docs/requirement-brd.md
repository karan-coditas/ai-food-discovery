# Dabba: Business Requirements Document (Detailed)

| | |
|---|---|
| **Document** | Detailed BRD for the Dabba platform: Customer, Cook, Rider and Ops / Finance apps |
| **Version** | 0.1 (draft for client validation) |
| **Date** | 2026-12-17 |
| **Inputs** | `Dabba discovery call.docx` (transcript, ended early) and [`dabba-brd-plan.md`](./dabba-brd-plan.md) |
| **Status** | **Not yet validated with the client.** Items marked **Proposed** are our recommended defaults, to be confirmed or replaced in the next session |

### How to read this document

- **Priority**: **M** = must have, **S** = should have, **C** = could have.
- **Phase**: every requirement is tagged with one of these:
  - **POC**: built in the proof of concept and carried into the full product, hardened.
  - **POC-lite**: a simplified or manual version in the POC, replaced by the full version later. The change is described in §3.3.
  - **FULL**: not in the POC. Delivered in the full product only.
- **Proposed**: a rule or value the client never stated. We suggest it as the default and it needs sign-off.
- All times are **IST**. All money is stored in **paise as integers**.

---

## 1. Background and goals

### 1.1 Problem

- **Supply side:** many home cooks (aunties, retired people) make very good food but have no reliable way to sell it.
- **Demand side:** office workers and students want *ghar ka khana* (home-style food) every day without having to think about it.
- **Pilot pain points heard on the call:**
  - Cooks were overloaded beyond their capacity, and two cooks quit.
  - Cook dropouts were handled by phoning other cooks by hand.
  - Steel boxes are being lost.
  - The rider app hangs in basements with no network.
  - Kitchen and rider blame each other when food is late.
  - The free trial was abused: one person took it four times.
  - Operations run on WhatsApp groups.
  - The month-end books did not tally.

### 1.2 Value proposition

1. **For the customer:** a guaranteed home-style lunch every working day, with the flexibility to skip, pause or redirect, and paying only for meals actually received.
2. **For the cook:** a steady, prepaid income stream. Cooks set their own prices and menus, and are **never** pushed past their declared capacity.
3. **For Dabba:** a commission on every meal, with operations and finance that scale without WhatsApp and spreadsheets.

### 1.3 Business goals and success metrics (Proposed targets)

| Goal | KPI | POC target | Full target |
|---|---|---|---|
| Keep the lunch promise | % of scheduled meals delivered by the deadline | ≥ 95% | ≥ 98.5% |
| Never miss a meal | Missed meals per 1,000 scheduled | ≤ 10 | ≤ 2 |
| Cook retention | Monthly active-cook churn | Measure only | ≤ 5% |
| Customer retention | Renewal rate after cycle 1 | Measure only | ≥ 70% |
| Proactive operations | % of incidents detected by the system before a customer complaint | ≥ 60% | ≥ 90% |
| Money integrity | Month-end reconciliation variance | ₹0 | ₹0 |
| Trial abuse | Duplicate trials per 100 trials | ≤ 2 | ≤ 0.5 |
| Box loss | Boxes lost per 1,000 deliveries | Measure only | ≤ 5 |

---

## 2. Stakeholders, personas and apps

| Persona | Who | App | Key needs |
|---|---|---|---|
| **Customer** | Office worker, student, flatmates, family | Customer app | Discover a cook, subscribe, skip, pause, redirect, diet safety, fair compensation |
| **Group owner / member** | A flat or family sharing one subscription | Customer app | Shared plan with a per-member diet and per-member skip |
| **Cook** | Home cook, possibly not tech-savvy | Cook app | Weekly menu, capacity, own pricing, early meal counts, weekly payout |
| **Rider** | Delivery partner | Rider app (offline-first) | Route, pickups, drop points, box returns, works without network |
| **Ops agent** | Rahul plus two | Ops console (web) | Live day board, early alerts, reassignment, incidents, overrides |
| **Finance** | Shatakshi | Ops console, Finance module | Ledger, reconciliation, payouts, refunds, reports |
| **Admin / founder** | Aniruddha | Ops console, Admin module | Configuration, pricing policies, promotions, KPIs |

### 2.1 Roles and permissions (RBAC)

| Capability | Ops agent | Ops lead | Finance | Admin |
|---|---|---|---|---|
| View the day board and incidents | ✔ | ✔ | View | ✔ |
| Reassign a cook or rider | ✔ | ✔ | | ✔ |
| Grant compensation ≤ cap | ✔ | ✔ | | ✔ |
| Grant compensation > cap, waive a box charge | | ✔ | | ✔ |
| Issue a refund to source | | | ✔ | ✔ |
| Approve a payout batch | | | ✔ (maker) | ✔ (checker) |
| Change business-rule configuration | | | | ✔ |
| Post a manual ledger adjustment | | | ✔ (maker) | ✔ (checker) |

---

## 3. Scope and delivery phasing

### 3.1 In scope

There are four client surfaces: the Customer, Cook and Rider apps, plus the Ops console with Finance and Admin modules. One backend serves all four. Integrations cover payments, payouts, maps, messaging and push.

### 3.2 Out of scope (for both phases unless reopened)

- Meals other than lunch (breakfast, dinner, snacks).
- Menus picked per meal by the customer. The cook's daily menu is fixed per subscription and dish choice is not supported.
- Dabba-owned kitchens and inventory management for cooks.
- Multi-city launch (the system is built zone-aware so this can come later).
- Third-party logistics aggregator integration (reconsider if the rider model is third-party, see Q8).

### 3.3 POC vs Full: what changes

**POC objective:** prove the end-to-end daily loop and money integrity with real users in one zone:

> subscribe → skip / pause → order lock → cook → pickup → deliver → box return → ledger → payout

**Proposed POC scale:** 1 zone, ≤ 10 cooks, ≤ 150 subscribers, ≤ 5 riders.

| Capability | POC version | Full version (change) |
|---|---|---|
| Platforms | Customer and Cook as PWA or a single cross-platform Android build. Rider on Android. Ops console on web | Native-quality Android and iOS apps for customers. Android for cooks and riders. Store distribution |
| Languages | English and Hindi | Add regional languages (configurable). Voice prompts for cooks |
| Discovery | List of cooks in the zone with filters | Geo-ranked discovery, search, fairness-based ranking, a new-cook boost |
| Subscription billing | One-time payment per cycle through the gateway (UPI, cards) | Adds UPI Autopay / e-mandate auto-renewal, retries and dunning |
| Skip / pause / redirect | Full rules engine with cut-off and grace skips. Redirect only to saved addresses in the same zone | Redirect across zones where a route covers it, plus one-off addresses with validation |
| Shared subscriptions | Not included | Group plans with per-member diet and skip, and owner-pays |
| Cook unavailability | The system **suggests** ranked substitutes and ops confirms with one click | **Automatic** reassignment with notifications. Ops handles exceptions only |
| Standby capacity | Cooks declare standby slots. Ops uses them manually | Auto-used by reassignment, with a standby bonus |
| Rider app offline | Offline queue for pickup, deliver and box events, plus a sync-status indicator | Full offline route cache, photo proof of delivery queued, conflict resolution, battery and low-storage handling |
| Routing | Ops builds routes in the console (drag and drop) | Auto-generated routes with time windows. Ops can adjust |
| Box tracking | Count of boxes per customer (out / in) | QR- or tag-based box identity, deposit and penalty rules, box-loss analytics |
| Incidents and compensation | Ops logs the incident and picks compensation from a matrix. The system suggests the at-fault party from timestamps | Automatic detection and an auto-compensation rule engine, a dispute workflow, deduction caps |
| Ratings | Capture ratings and comments | Ranking score, fairness allocation, cook quality dashboards |
| Trial and referral | One trial per verified phone plus address, ops review queue | Multi-signal duplicate detection (device, payment instrument, address similarity). Referral programme |
| Alerts | Rule-based alerts on the day board, plus SMS or WhatsApp to the ops lead | Escalation chains, predictive ETA-breach alerts, on-call rota |
| Ledger | **Double-entry ledger from day one** (not simplified) | Same ledger, adding automated gateway and bank settlement matching |
| Cook payouts | System-generated weekly statement. Finance pays by bank transfer and records the UTR | Automated payouts API, failure retries, payout holds |
| Invoicing and tax | Basic receipts | GST-compliant invoices and credit notes, TCS/GST reports (per the CA's advice) |
| Reporting | Day summary, cook statement, month-end reconciliation | Full KPI dashboards, cohort and retention, cook economics |

**POC exit criteria (Proposed):**

1. Four consecutive weeks of daily operation in the pilot zone.
2. ≥ 95% on-time delivery.
3. Zero capacity breaches.
4. Zero allergen incidents.
5. Month-end reconciliation variance of ₹0.
6. Ops confirms that WhatsApp groups are no longer needed to run the day.

---

## 4. Domain model and glossary

| Term | Definition |
|---|---|
| **Zone** | A delivery area: a set of pin codes or a polygon, served by a set of cooks and riders |
| **Cook / Kitchen** | A home cook and their pickup location. One cook has one kitchen (POC) |
| **Weekly menu** | The dishes per working day for the next week, with ingredients, allergen tags and diet tags |
| **Capacity** | The maximum meals a cook will make per day (hard cap), plus optional **standby slots** for substitutions |
| **Plan** | A cook's offering, e.g. "Veg lunch, Mon–Fri", with a price per meal |
| **Subscription** | A customer's purchase of a plan for a **cycle** (Proposed: 30 days from the start date, not the calendar month) |
| **Meal entitlement** | One scheduled meal on one working day within a subscription |
| **Meal-day** | A customer's meal for a specific date, in one of these states: `scheduled`, `skipped`, `paused`, `redirected`, `locked`, `prepared`, `picked_up`, `delivered`, `failed`, `credited` |
| **Cut-off** | The time after which the next day's meal-days lock and counts go to cooks |
| **Grace skip** | A limited number of skips allowed after the cut-off with a full credit (Proposed), to cover emergencies like a fever |
| **Substitution** | Fulfilling a meal-day with a different cook when the original cook is unavailable |
| **Route** | A rider's ordered list of pickups (kitchens) and drops for a day |
| **Drop point** | Where a meal is handed over: desk, reception, gate, or a security locker |
| **Box** | A reusable steel tiffin. It travels kitchen → customer → back |
| **Incident** | A late, wrong, missing, damaged or diet-violating meal, a box loss, or a cook or rider no-show |
| **Wallet / credits** | A customer's balance from skipped or failed meals and compensation, split into **paid credit** (refundable) and **promo credit** (non-refundable) |
| **Ledger** | The append-only double-entry record of every money movement |

**Core relationships:**

- A Customer has one or more Subscriptions.
- A Subscription has many Meal-days.
- Each Meal-day is fulfilled by one Cook (original or substitute) and delivered on one Route.
- A Route is run by one Rider.
- Every money event produces Ledger entries.

---

## 5. The daily operating clock (Proposed, configurable per zone)

| Time | Event | System behaviour |
|---|---|---|
| Thu 18:00 | **Menu publish deadline** for the next week | Cooks who miss it are reminded. Their last menu is rolled over if allowed (BR-15) |
| Fri 12:00 | Menu visible to subscribers | Diet conflicts are flagged to the cook and ops |
| D-1 21:00 | **Cut-off** for meal-day D | Meal-days lock. Final counts are pushed to cooks (with a per-customer diet list). Routes are frozen |
| D-1 21:00 → D 07:00 | **Grace window** | Only grace skips are allowed (BR-02). No new orders or unskips beyond spare capacity |
| D 07:00 | Cook morning check-in ("cooking today ✔") | If there's no check-in by 07:30 → ops alert and the substitution flow starts |
| D 07:00 → 10:30 | Cooking | A cook reporting unavailability here triggers an **emergency substitution** |
| D 10:30–11:30 | Pickup window | Each kitchen marks "ready". The rider scans pickups |
| D 12:30 | **Delivery deadline** | Not delivered by then → late incident (BR-08) |
| D 12:30 → D+1 | Box return | Empty boxes are collected at the next delivery or on a pickup run |
| D 18:00 | Day close | Unresolved incidents are escalated. Meal-days are finalised. Ledger postings run (revenue recognition, payables) |
| Monday (weekly) | Cook payout run | The statement covers the previous Mon–Sun. Payout by Wednesday (Proposed) |
| Cycle end | Renewal | Credits are applied to the renewal. Refunds are processed on cancellation |
| Month end | Close | Reconciliation report. Variance must be ₹0 before close |

---

## 6. Business rules

Every rule is configurable by Admin unless marked fixed. Values are **Proposed**.

| ID | Rule | Proposed default | Source / tension |
|---|---|---|---|
| **BR-01** | **Standard cut-off** for skip, pause, redirect and unskip of day D | D-1 21:00. Changes before the cut-off give a **full credit** | "in time matters because the cooks go to the market early" |
| **BR-02** | **Grace skips** after the cut-off (the emergency case) | 2 per customer per cycle, allowed until D 07:00. Customer gets a full credit. **The cook is still paid** for the locked meal. Dabba absorbs the cost as goodwill expense | "someone wakes up with fever" vs "who pays for the sabzi" |
| **BR-03** | Skip after grace is used up, or after D 07:00 | Allowed (the meal won't be delivered) but **no credit**. Option C: "send to a colleague at the same drop point" | Protects cook economics |
| **BR-04** | **Pay only for what you get** | Every meal-day not delivered for any reason other than BR-03 becomes **paid credit** at the price paid. Credit applies to the next renewal. Remaining paid credit is refunded on cancellation | "customer should only pay for what they actually get" |
| **BR-05** | **Capacity is a hard cap** (fixed, not configurable) | The system never assigns more meals to a cook than daily capacity, plus standby slots the cook explicitly accepts. Ops override is **not** allowed | "we should never push more than that. bilkul nahi" (absolutely not) |
| **BR-06** | **Guaranteed lunch every working day** | Working days are Mon–Fri by default (Mon–Sat plans optional). The platform holiday calendar is per zone, and holidays are not charged. Every locked meal-day must end as `delivered` or `credited + compensated` | "subscriber is guaranteed lunch every working day" |
| **BR-07** | **Substitution** when a cook is unavailable | Find a substitute in this order: (1) **hard filters**: diet and allergen compatible, has free or standby capacity, reachable by the route before the deadline. (2) **Ranking**: rating, reliability, similarity of cuisine and price, rotation fairness. The customer never pays more. If the substitute's price is higher, Dabba absorbs the difference. If no substitute is found → full credit plus a compensation credit | "the system should just handle" |
| **BR-08** | **Lateness and failure compensation** | Up to 15 min late: none. 15–45 min late: 50% of the meal price as credit. Over 45 min, missing or wrong: 100% credit plus a ₹50 promo credit. Diet or allergen violation: 100% refund plus ₹200 promo credit, and a **Severity-1** incident | "customer should get compensated, fairly" |
| **BR-09** | **Fault attribution** | Uses timestamps: cook "ready" mark, rider pickup scan, rider "arrived at drop", and "delivered". Cook ready after the scheduled pickup time → kitchen fault (for the delay up to pickup). Pickup after ready plus 10 min, or transit beyond the planned ETA → rider or logistics fault. Both late → cost split by delay minutes. Missing data → ops decides, defaulting to platform fault | "rider will say kitchen gave late, kitchen will say rider came late" |
| **BR-10** | **Who bears compensation** | The at-fault party bears it through a payout deduction, **capped** at 1 meal value per incident and 10% of weekly payout. Anything above the cap, and platform-fault cases, go to Dabba expense. Force majeure (declared by ops: rain, strike) → Dabba bears it | "whoever did the mistake should bare the cost" |
| **BR-11** | **Cook pricing autonomy** | Cooks can change prices anytime with ≥ 7 days' notice. New prices apply to new subscriptions and renewals only. **Active cycles are price-locked**. Ops cannot set cook prices | "they can change there prices, it's their business" |
| **BR-12** | **Commission** | A % of the cook price per **delivered** meal (rate to be decided, e.g. 15–20%). No commission on credited or undelivered meals. On a substitution, commission is calculated on the substitute cook's price | "commission on every meal" |
| **BR-13** | **Free trial eligibility** | One trial per person. "Person" is matched on verified phone, delivery address (normalised), device ID and payment instrument; any match = duplicate. Trial = 2 meals (Proposed). The cook is paid in full for trial meals and Dabba bears the cost | Pilot abuse: 4 trials by one person |
| **BR-14** | **Referral reward** (FULL) | The referrer gets a promo credit after the referee's **first paid cycle completes**. No reward for the same address or device. Monthly cap per referrer | "something, like a reward, we haven't decided" |
| **BR-15** | **Weekly menu** | Must be published by Thu 18:00 with ingredient and allergen tags for every dish. If missed, last week's menu rolls over (if the cook enabled auto-rollover); otherwise ops is alerted. Menu edits after the cut-off for a day need ops approval and an allergen re-check | "cook puts the menu for the week" |
| **BR-16** | **Ranking fairness** (FULL) | Discovery ranking = Bayesian-averaged rating × reliability score. New cooks get a guaranteed exposure slot for their first 4 weeks. Substitution volume is rotated among eligible cooks | "good cooks should get more orders but new cooks also should get chance" |
| **BR-17** | **Box policy** | Each delivery records box IDs or count out. Empty boxes are returned at the next delivery. Unreturned after 3 working days → reminder. After 7 → box charge (amount to be decided) to the customer, refunded if the box is returned later | "we are losing so many boxes" |
| **BR-18** | **Cancellation** | A customer can cancel anytime. Future meal-days after the cut-off are cancelled, and remaining paid credit is refunded to source within 7 working days. Promo credit is forfeited | Pay-for-what-you-get |
| **BR-19** | **Renewal failure** | 3-day grace with reminders. No deliveries while unpaid. Credits are retained for 90 days | |
| **BR-20** | **Cook payout cycle** | Weekly (Mon–Sun). Payout = Σ (cook price × delivered meals) + paid grace / trial meals − commission − capped deductions ± adjustments. A negative balance carries forward and is never recovered beyond the cap | "cooks get paid weekly" |

---

## 7. Functional requirements

### 7.1 Accounts and onboarding (ACC)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| ACC-01 | Customer signs up with mobile OTP, name, and one or more addresses (geocoded, with a drop-point type and instructions such as "reception only, 3rd floor, call Ramesh") | M | POC |
| ACC-02 | Address validation: the address must fall inside a serviceable zone, otherwise it is waitlisted with a notify-me option | M | POC |
| ACC-03 | Customer diet profile: veg, non-veg or egg, Jain (no onion or garlic), allergens (peanut, tree nut, gluten, dairy, sesame, soy, others), plus spice level (soft preference) | M | POC |
| ACC-04 | Cook onboarding: OTP, KYC (Aadhaar or PAN, per policy), bank account with penny-drop verification, kitchen address and photos, FSSAI registration number, cuisines, diet capabilities (e.g. can do Jain) | M | POC-lite (ops enters data and verifies manually) |
| ACC-05 | Rider onboarding: OTP, ID, licence, vehicle, bank details (if paid by the platform), zone assignment | M | POC-lite |
| ACC-06 | Ops console login with SSO or email plus 2FA, and RBAC as in §2.1 | M | POC |
| ACC-07 | Phone number change with OTP on both old and new numbers. History preserved | S | FULL |
| ACC-08 | Account deletion on request (DPDP Act): anonymise PII, keep financial records for the statutory period | M | FULL |

### 7.2 Discovery and catalogue (DSC)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| DSC-01 | List cooks who serve the customer's address zone, showing photo, cuisines, diet tags, price per meal, rating, number of subscribers, and next week's menu | M | POC |
| DSC-02 | **Diet-safe filtering**: cooks who cannot meet the customer's allergen or Jain needs are hidden by default. Showing them needs an explicit toggle with a warning | M | POC |
| DSC-03 | Show availability: "x slots left", or "Full, join waitlist" when subscriptions reach capacity | M | POC |
| DSC-04 | Ranking per BR-16, plus search by dish or cuisine | S | FULL |
| DSC-05 | Cook profile page with reviews, hygiene badges (FSSAI verified) and a sample photo gallery | S | FULL |

### 7.3 Subscription and plans (SUB)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| SUB-01 | Customer chooses cook → plan (days pattern Mon–Fri or Mon–Sat, meals per day = 1, quantity) → start date → address → pays for the cycle in advance | M | POC |
| SUB-02 | Cycle price = price per meal × eligible working days in the cycle (holidays excluded) − applied credits. Show the breakdown before payment | M | POC |
| SUB-03 | Earliest start = the first working day whose cut-off hasn't passed and where the cook has capacity | M | POC |
| SUB-04 | Subscription status: `pending_payment`, `active`, `paused`, `grace` (renewal failed), `cancelled`, `completed` | M | POC |
| SUB-05 | Renewal: reminder 3 days before the cycle ends, one-tap renew with the price shown (it may differ per BR-11) | M | POC-lite (manual renew) |
| SUB-06 | Auto-renew with UPI Autopay or e-mandate, retries and dunning (BR-19) | S | FULL |
| SUB-07 | Switch cook at renewal, or mid-cycle with the balance carried as credit (only if the new cook has capacity) | S | FULL |
| SUB-08 | Cancellation and refund per BR-18 | M | POC |
| SUB-09 | Waitlist for a full cook. Auto-offer the slot when capacity frees, with a 12 h hold | C | FULL |

### 7.4 Meal-day changes: skip, pause, redirect (CHG)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| CHG-01 | A calendar view of upcoming meal-days with their state and the cut-off countdown for each | M | POC |
| CHG-02 | Skip a single day. Credit per BR-01 / BR-02 / BR-03, with the credit outcome shown **before** the customer confirms | M | POC |
| CHG-03 | Pause a date range (max 30 days per cycle, Proposed). Paused days are credited. Auto-resume with a reminder 1 day before | M | POC |
| CHG-04 | Unskip or resume before the cut-off, subject to the cook's capacity. After the cut-off only if the cook has spare capacity **and** accepts (FULL) | M | POC (before cut-off only) |
| CHG-05 | Redirect a day's meal to another saved address. Allowed only if that address is served by a route that can meet the deadline | S | POC-lite (same zone only) |
| CHG-06 | Grace skip with the remaining balance shown ("1 of 2 grace skips left") | M | POC |
| CHG-07 | "Send to a colleague": a late skip delivered to a named person at the same drop point (no credit) | C | FULL |
| CHG-08 | Bulk changes, e.g. "skip all Fridays this cycle", applied as individual meal-day changes | C | FULL |
| CHG-09 | Every change is audit-logged (who, when, channel, before and after state). The state at the cut-off is authoritative | M | POC |

### 7.5 Diet and allergen safety (DIET)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| DIET-01 | Every dish in a menu must carry diet tags (veg, Jain and so on) and allergen tags before it can be published | M | POC |
| DIET-02 | Publishing a weekly menu runs a **conflict check** against every subscriber's profile. Conflicts are flagged to the cook (offer a variant dish for that customer) and to ops | M | POC |
| DIET-03 | An unresolved conflict at the cut-off → that meal-day is auto-credited and the customer is notified. **A meal that conflicts is never sent** | M | POC |
| DIET-04 | The cook's daily prep list shows per-customer labels: name, drop point, diet and allergen badges (e.g. "JAIN", "NO PEANUT") | M | POC |
| DIET-05 | Box labels (printable sticker or a code on the box) carry the customer name and diet badges, so swaps can be spotted | S | POC-lite (handwritten / printed list) |
| DIET-06 | Substitution (SUBST) applies the same hard filters | M | POC |
| DIET-07 | Customer edits to their allergen profile mid-cycle re-run the conflict check for future days | M | POC |

### 7.6 Shared subscriptions (GRP), FULL

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| GRP-01 | An owner creates a group (flat or family), invites members by phone, and pays for N meals per day | S | FULL |
| GRP-02 | Each member has their own diet profile. The cook's prep list shows each member's meal separately | S | FULL |
| GRP-03 | A member can skip their own meal (credit goes to the owner's wallet) without affecting the others | S | FULL |
| GRP-04 | Same address by default. Per-member redirect is allowed if routable | C | FULL |
| GRP-05 | A member leaving the group reduces quantity from the next cut-off. Credit goes to the owner | S | FULL |
| GRP-06 | Split payment among members | C | FULL (later) |

### 7.7 Cook app (CKA)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| CKA-01 | Weekly menu builder: dish per day, reusable dish library, ingredients, diet and allergen tags, photo. Copy last week | M | POC |
| CKA-02 | Set daily capacity (hard cap) and standby slots per day. Capacity cannot be cut below already-committed meals for locked days. Cutting it for future days below active subscriptions needs ops-mediated subscriber moves | M | POC |
| CKA-03 | Set prices per plan with a future effective date (BR-11) | M | POC |
| CKA-04 | Mark leave in advance (date range: festival, travel). Affected customers are notified and substitutions pre-planned | M | POC |
| CKA-05 | **Same-day "I can't cook today"** button with reason (sick, gas cylinder, power, other). Triggers emergency substitution | M | POC |
| CKA-06 | Final count at the cut-off: meals per dish with a per-customer diet list. Push notification plus SMS or WhatsApp fallback | M | POC |
| CKA-07 | Morning check-in ("cooking today") and "ready for pickup" with the number of boxes | M | POC |
| CKA-08 | Earnings view: today, this week, the payout statement (line items, commission, deductions with incident references), payout status with UTR | M | POC |
| CKA-09 | Dispute a deduction with a comment. Goes to the ops review queue | S | FULL |
| CKA-10 | Simple UI: large buttons, Hindi or regional language, icons, voice prompts for key actions | S | POC-lite (Hindi only) |
| CKA-11 | Ratings and reviews received (customer identity masked) | S | FULL |

### 7.8 Order generation and capacity (ORD)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| ORD-01 | At the cut-off, lock all meal-days for D and generate per-cook production orders and per-route manifests | M | POC |
| ORD-02 | Enforce BR-05 at every point a meal-day is assigned: subscribe, unskip, redirect, substitution, ops action | M | POC |
| ORD-03 | Daily capacity forecast: committed vs capacity vs standby per cook and per zone for the next 7 days. Flag a zone whose total standby buffer is below X% (Proposed 10%) | S | FULL |
| ORD-04 | Lock job runs idempotently. Reruns never duplicate orders | M | POC |

### 7.9 Substitution and reassignment (SUBST)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| SUBST-01 | Triggers: cook leave (planned), "can't cook today" (emergency), no check-in by 07:30, ops action | M | POC |
| SUBST-02 | Candidate search per BR-07: hard filters first, then ranking. Can split one cook's customers across several substitutes | M | POC |
| SUBST-03 | **POC**: the system proposes a plan (customer → substitute cook) and ops approves in one click. **FULL**: auto-executes. Ops sees the result and handles leftovers | M | POC-lite |
| SUBST-04 | Substitute cook gets an accept/decline request with a deadline (15 min). A decline or timeout moves to the next candidate | M | POC |
| SUBST-05 | Customer notification: "Today your lunch is from <cook>. Menu: … Same diet rules apply." | M | POC |
| SUBST-06 | Routes are recalculated for the new pickup points | M | POC-lite (ops edits the route) |
| SUBST-07 | Price handling per BR-07. The original cook gets no pay for substituted meals. The substitute is paid their own price plus a standby bonus (FULL) | M | POC |
| SUBST-08 | No feasible substitute → credit plus compensation per BR-07, and a Severity-2 incident | M | POC |

### 7.10 Delivery, routing and the rider app (DLV)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| DLV-01 | Day's route: ordered pickups (kitchen, expected box count, ready status) then drops (customer, drop point, instructions, diet badges, box count) | M | POC |
| DLV-02 | Route planning: POC is manual in the ops console. FULL is auto-optimised by pickup windows, drop deadlines and rider capacity | M | POC-lite |
| DLV-03 | **Pickup scan**: confirm meals and boxes collected per kitchen (scan or tap). A mismatch is flagged | M | POC |
| DLV-04 | **Drop**: mark delivered, with drop-point type (desk, reception, gate, locker), optional receiver name, photo proof (Proposed: required for reception drops) | M | POC |
| DLV-05 | **Offline-first**: every action is saved to the device first with a device timestamp and idempotency key, then synced when online. The UI shows a per-item sync state: "Saved on phone ⏳" or "Synced ✔" | M | POC |
| DLV-06 | Offline route cache downloaded before the route starts (manifests, addresses, instructions), so the app never "hangs" on a network call | M | POC |
| DLV-07 | Photos queued offline and uploaded later (compressed). Text events sync first | S | FULL |
| DLV-08 | Customer unavailable or reception closed → follow the address's fallback instruction, otherwise call the customer (masked number). Then mark `failed – customer unavailable` with a reason. This counts as delivered if left at the agreed drop point | M | POC |
| DLV-09 | Report a problem: spill, damage, wrong count, vehicle issue. Creates an incident with a photo | M | POC |
| DLV-10 | Box collection: record empty boxes collected per customer at each drop | M | POC |
| DLV-11 | Live rider location shared with ops while on route (when online) | S | FULL |
| DLV-12 | Customer-facing tracking: "Picked up", then "Arriving soon" | C | FULL |

### 7.11 Box management (BOX)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| BOX-01 | Box ledger per customer: out, in, outstanding | M | POC-lite (counts) |
| BOX-02 | Box identity with a QR code or tag. Each box tracked kitchen → rider → customer → rider → kitchen | S | FULL |
| BOX-03 | Reminders and charges per BR-17. Charge reversed on return | S | FULL |
| BOX-04 | Kitchen box inventory: boxes held per cook, with a top-up request | S | FULL |
| BOX-05 | Box-loss report by zone, rider and customer | S | FULL |

### 7.12 Incidents, compensation and disputes (INC)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| INC-01 | Incident types: late, missing, wrong meal, diet violation, damaged, cook no-show, rider no-show, box loss, customer unreachable | M | POC |
| INC-02 | Sources: customer report in the app (within 2 h of the deadline), rider report, auto-detection (deadline breach, no check-in, missing pickup scan) | M | POC (auto-detection limited to deadline breach and no check-in) |
| INC-03 | **Fault attribution** per BR-09, using the event timeline. The suggested fault is shown to ops | M | POC |
| INC-04 | **Compensation** per BR-08. POC: ops applies it from the matrix. FULL: auto-applied, and ops reviews exceptions | M | POC-lite |
| INC-05 | **Cost allocation** per BR-10, through payout deductions with caps | M | POC |
| INC-06 | Dispute workflow: cook or rider contests a fault → ops lead decides → the ledger reversal is automatic | S | FULL |
| INC-07 | Abuse controls: customers whose claims exceed a threshold (e.g. 3 per cycle) go to manual review. Delivery photo evidence is shown to ops | S | FULL |
| INC-08 | Diet-violation (Severity-1) incidents page the ops lead immediately and require a root-cause note before closing | M | POC |

### 7.13 Ratings and quality (RAT)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| RAT-01 | Customer rates a meal (1–5, optional tags and comment) until the end of the next day | S | POC |
| RAT-02 | Only delivered meals can be rated. One rating per meal-day | M | POC |
| RAT-03 | Cook score = Bayesian rating (recent-weighted) plus a reliability factor (check-ins, on-time ready, unavailability rate) | S | FULL |
| RAT-04 | Low-score alert to ops (rating < 3.5 over the last 20 meals) for coaching | S | FULL |

### 7.14 Trials, referrals and promotions (PRM)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| PRM-01 | Free trial per BR-13: verified phone and address in the POC. Device and payment-instrument matching in FULL | M | POC-lite |
| PRM-02 | Duplicate check with a fuzzy address match (same building and flat). A suspected duplicate goes to an ops review queue, it isn't hard-blocked | M | POC-lite |
| PRM-03 | Trial-to-paid conversion flow: after the last trial meal, prompt to subscribe to that cook | S | POC |
| PRM-04 | Referral programme per BR-14 | C | FULL |
| PRM-05 | Promo codes and promo credits with expiry, budget caps and eligibility rules | C | FULL |

### 7.15 Payments, wallet and refunds (PAY)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| PAY-01 | Gateway integration (UPI, cards, net banking). Order creation, webhook confirmation, **idempotent** activation (a duplicate callback never creates a duplicate subscription) | M | POC |
| PAY-02 | Wallet with separate **paid credit** (refundable) and **promo credit** (non-refundable, with expiry). Promo credit is spent first, then paid credit (Proposed). Full transaction history visible to the customer | M | POC |
| PAY-03 | Credits apply automatically to the next renewal. The customer can opt for a refund to source instead | M | POC |
| PAY-04 | Refunds to source through the gateway. Fallback to a bank account collected from the customer if the source fails (expired card, closed account) | M | POC-lite (fallback is manual) |
| PAY-05 | Double payment / payment after cancellation → automatic refund | M | POC |
| PAY-06 | Chargebacks: record them, suspend the subscription, attach evidence (delivery proofs) | S | FULL |
| PAY-07 | The wallet is a **closed-system** balance (usable only for Dabba meals, no cash-out of promo credit), to stay outside RBI PPI licensing (legal to confirm) | M | POC |

### 7.16 Finance, ledger and payouts (FIN)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| FIN-01 | **Double-entry ledger**, append-only. Corrections only through reversal entries. Every entry links to a source event (payment, meal-day, incident, payout) | M | POC |
| FIN-02 | Chart of accounts (Proposed): Gateway Clearing, Bank, Customer Advance (liability), Customer Paid Credit (liability), Promo Credit (liability / contra-expense), Cook Payable, Rider Payable, Commission Revenue, Goodwill / Grace Expense, Compensation Expense, Trial & Promo Expense, Substitution Price-Difference Expense, Gateway Fees, Box Charges, Refunds Payable, Taxes Payable | M | POC |
| FIN-03 | Posting rules for each event. Key ones: payment received, meal delivered (recognise commission, accrue cook payable), meal credited, grace skip, compensation, deduction, refund, payout, gateway settlement and fees | M | POC |
| FIN-04 | Weekly cook payout run: compute per BR-20 → finance review (maker) → approval (checker) → execute (POC: bank transfer with the UTR entered; FULL: payouts API) → statement to the cook | M | POC-lite |
| FIN-05 | Gateway settlement reconciliation: match settlements and fees to ledger entries. Unmatched items go to an exceptions queue | M | POC-lite (CSV import) |
| FIN-06 | **Month-end close**: trial balance, customer liability roll-forward (opening advance + receipts − recognised − refunds = closing), cook payable roll-forward, variance report. Close is blocked unless variance = ₹0 or every difference is explained with an adjustment | M | POC |
| FIN-07 | Accrual handling at period boundaries: payment on the 31st and settlement on the 2nd sit in Gateway Clearing, not lost | M | POC |
| FIN-08 | GST-compliant invoices and credit notes. Tax reports (GST treatment, including Section 9(5) and TCS, as advised by the client's CA) | M | FULL |
| FIN-09 | Exports to accounting (Tally or Zoho format) | S | FULL |
| FIN-10 | Rounding: all amounts in integer paise. Commission rounded half-up per meal line. The sum of lines equals the statement total | M | POC |

### 7.17 Notifications (NTF)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| NTF-01 | Channels: push, SMS, WhatsApp Business (templates). Per event: a primary channel and a fallback | M | POC-lite (push + SMS or WhatsApp) |
| NTF-02 | Customer events: subscription confirmed, cut-off reminder (optional), substitution, delivered, late / incident, credit issued, renewal due or failed, box reminder | M | POC |
| NTF-03 | Cook events: final count at the cut-off, substitution request, menu deadline reminder, payout sent, deduction notice | M | POC |
| NTF-04 | Rider events: route assigned, route changed (substitution), sync failures pending | M | POC |
| NTF-05 | Quiet hours (no non-critical customer messages 22:00–07:00) and user notification preferences | S | FULL |

### 7.18 Ops console (OPS)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| OPS-01 | **Live day board** per zone: meal-days by state, cooks (checked in / ready / unavailable), riders (route progress, last sync), open incidents | M | POC |
| OPS-02 | **Proactive alerts** with severity, sent to the console and the ops lead's phone. The alert set is §7.18.1 | M | POC-lite |
| OPS-03 | Acknowledge and resolve alerts, with an owner and SLA timer. Alerts **escalate** to the next on-call if not acknowledged within N minutes | S | FULL |
| OPS-04 | Customer 360: subscriptions, meal-day calendar, wallet, incidents, boxes, communication log | M | POC |
| OPS-05 | Cook 360 and Rider 360: capacity, menus, reliability, incidents, payouts | M | POC |
| OPS-06 | Manual actions (all reason-coded and audit-logged): reassign, credit, compensate, waive, change a meal-day, mark delivered with proof | M | POC |
| OPS-07 | Holiday calendar and force-majeure declaration per zone (affects BR-06 and BR-10) | M | POC |
| OPS-08 | Concurrency safety: two agents can't act on the same incident at once (claim / lock) | S | FULL |

#### 7.18.1 Alert catalogue (Proposed thresholds)

| Alert | Trigger | Severity | Phase |
|---|---|---|---|
| Cook not checked in | No check-in by 07:30 on a working day with locked meals | High | POC |
| Cook unavailable | "Can't cook today" pressed | High | POC |
| Substitution unresolved | Meals without a feasible substitute 15 min after the trigger | Critical | POC |
| Kitchen not ready | Not marked "ready" by the pickup time + 10 min | Medium | POC |
| Rider not started | Route not started by the planned start + 10 min | High | POC |
| Rider silent | No sync for 20 min during a route (may just be a basement; shows the last known stop) | Medium | POC |
| Deadline at risk | Projected ETA beyond 12:30 for ≥ 1 drop | High | FULL |
| Deadline missed | Undelivered at 12:30 | High | POC |
| Diet conflict open | Menu conflict unresolved 12 h before the cut-off | High | POC |
| Capacity buffer low | Zone standby < 10% for tomorrow | Medium | FULL |
| Renewals failing | Gateway failure rate > 5% in 1 h | Medium | FULL |
| Payout failure | Any payout returned or failed | Medium | FULL |

### 7.19 Admin and configuration (ADM)

| ID | Requirement | Pri | Phase |
|---|---|---|---|
| ADM-01 | Manage zones (pin codes or polygon), delivery deadline, cut-off and grace times per zone | M | POC |
| ADM-02 | Configure business-rule parameters (BR-01 to BR-20), with versioning and effective dates. Changes never apply retroactively to locked days | M | POC-lite (config file / DB) |
| ADM-03 | Commission rate (global and per-cook override), compensation matrix, deduction caps, box charge, trial size | M | POC-lite |
| ADM-04 | Feature flags per zone (e.g. auto-substitution on or off) | S | FULL |

### 7.20 Reporting and analytics (RPT)

| ID | Report | Pri | Phase |
|---|---|---|---|
| RPT-01 | Daily ops summary: scheduled, delivered, late, missed, substitutions, incidents by fault | M | POC |
| RPT-02 | Cook weekly statement and earnings | M | POC |
| RPT-03 | Month-end reconciliation pack (FIN-06) | M | POC |
| RPT-04 | KPI dashboard (§1.3) | S | FULL |
| RPT-05 | Cohorts: trial → paid conversion, renewal, churn reasons | S | FULL |
| RPT-06 | Cook economics: utilisation (meals ÷ capacity), price trends, earnings distribution | C | FULL |
| RPT-07 | Box-loss and incident trends by zone, rider and cook | S | FULL |

---

## 8. Edge cases and expected behaviour

### 8.1 Subscription, payment and renewal

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-01 | Gateway charged the customer but the app crashed or the webhook was delayed | Subscription activates on the webhook or a status poll. Idempotent: never two subscriptions, and never "paid but no subscription" for more than 5 min (reconciler job) | POC |
| E-02 | Customer pays twice for the same cycle | The second payment is auto-refunded. Ledger: receipt then refund | POC |
| E-03 | Subscribes at 22:00 for "tomorrow" (after the cut-off) | Earliest start = day after tomorrow. Shown before payment | POC |
| E-04 | Start date falls on a holiday | Start moves to the next working day. Price excludes holidays | POC |
| E-05 | Cook reaches capacity while the customer is on the payment page | Slot held for 10 min at checkout. If the hold expires and capacity is gone → payment blocked, or auto-refunded if it already went through | POC |
| E-06 | Cook raises the price mid-cycle | Active cycle unaffected (BR-11). Renewal shows the new price with a notice | POC |
| E-07 | Renewal payment fails | Grace per BR-19. No meals are locked for unpaid days. Credits are retained | POC |
| E-08 | Cook leaves the platform mid-cycle | Customer is offered a substitute cook (same price, Dabba absorbs any difference) or a refund of remaining meals | POC-lite (ops handles) |
| E-09 | Customer relocates outside every zone | Cancel with full refund of remaining paid credit. Waitlist for the new area | POC |
| E-10 | Refund to source fails (expired card, closed UPI) | Move to `refund_pending_bank`. Collect bank details. Finance pays manually and the ledger records it | POC-lite |
| E-11 | Chargeback raised for meals that were delivered | Subscription suspended. Evidence pack (delivery timestamps, photos) provided. Ledger records the dispute hold | FULL |

### 8.2 Skip, pause and redirect

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-12 | Skip at 20:59 vs 21:01 (cut-off boundary) | Server time decides. A request that was **started** before the cut-off and arrives within 60 s is honoured (client timestamp plus server tolerance) | POC |
| E-13 | Customer skips, unskips, skips repeatedly before the cut-off | The last state at the cut-off wins. Credit is calculated once. Every toggle is audited | POC |
| E-14 | Fever at 06:30, grace skips left | Grace skip: full credit to the customer, the cook is still paid, Dabba expense (BR-02) | POC |
| E-15 | Same, but no grace skips left, or it's 08:00 | Allowed with no credit (BR-03). Offer "send to colleague" (FULL) | POC |
| E-16 | Pause overlaps already-skipped days | No double credit. A day is credited once | POC |
| E-17 | Pause spans the cycle end | Remaining paused days carry into the renewal. The renewal price excludes them | POC |
| E-18 | Pause with no end date | Max 30 days, then auto-resume. Reminder 1 day before. Option to extend | POC |
| E-19 | Redirect to an address outside the cook's routable area | Blocked with a reason. Suggest a skip instead | POC |
| E-20 | Redirect to an office where riders can't pass reception | Uses that address's drop-point instructions. Reception drop needs a photo | POC |
| E-21 | Unskip after the cut-off | Only if the cook has a spare or standby slot **and** accepts. Otherwise refused, with no penalty | FULL |
| E-22 | Customer changes the redirect address after the route is frozen | Treated as after the cut-off: refused, unless ops overrides and a route can serve it | POC |

### 8.3 Diet and allergen

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-23 | Next week's menu has a peanut dish and a subscriber is peanut-allergic | Conflict flagged at publish. Cook offers a variant for that customer, or the meal-day is auto-credited. The conflicting meal is never sent | POC |
| E-24 | Cook edits a dish after the cut-off (e.g. ingredient unavailable) | Needs ops approval. Allergen re-check runs. A conflicting change is blocked or the meal is credited | POC |
| E-25 | Substitute pool has no Jain-capable cook | Widen the search to adjacent zones if routable. Otherwise credit plus compensation | POC |
| E-26 | Customer adds an allergy for tomorrow at 23:00 (after the cut-off) | Tomorrow's meal is re-checked. If it conflicts → auto-credit (safety over economics; the cook is still paid). Ops is notified | POC |
| E-27 | Undeclared allergen discovered after delivery (customer reaction) | Severity-1 incident. Ops lead paged. Cook menus for that dish suspended pending review. Full refund plus compensation | POC |
| E-28 | Group with members of different diets (Jain + non-Jain) | Separate meals per member on the prep list and box labels | FULL |

### 8.4 Cook capacity and availability

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-29 | Cook tries to cut capacity below active subscriptions | Blocked for locked days. For future days → ops-mediated: move customers (with consent) or keep capacity until renewal | POC |
| E-30 | Demand exceeds capacity | Cook shows "Full". Waitlist (FULL). **Never** oversold, under any concurrency (DB-level constraint, not just UI) | POC |
| E-31 | Two customers grab the last slot at the same moment | Exactly one succeeds (atomic reservation). The other is told immediately | POC |
| E-32 | Cook unavailable for a festival week (planned) | Leave entered in advance. Customers notified ≥ 48 h ahead with substitute details, or the option to pause | POC |
| E-33 | Cook presses "can't cook" at 09:30 (mid-preparation) | Emergency substitution. Candidates limited to standby slots that can still cook in time. If short → credit plus compensation. Fault = cook, but **cook-illness exemption** from deduction (Proposed: first 2 per month) | POC |
| E-34 | Cook doesn't check in and doesn't answer | At 07:30, alert plus auto-call (FULL). At 08:00, start the substitution flow by default | POC-lite |
| E-35 | Regional festival where many cooks are off at once | Zone-level holiday or reduced-service day declared by ops. Customers credited, and no "guarantee" breach | POC |
| E-36 | Cook marked ready but the box count is short at pickup | Rider flags a mismatch. Short meals get a missing incident with cook fault. Ops tries a substitute only if time allows | POC |
| E-37 | Substitute cook accepts and then fails too | Second-level substitution. If none → credit plus compensation. Reliability penalty for the substitute | POC |

### 8.5 Delivery and rider

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-38 | No network in the IT-park basement | Action saved on the phone ("Saved ⏳"), the UI is not blocked, and it syncs when back online. The rider never needs to re-mark | POC |
| E-39 | Rider's phone dies mid-route | Ops sees "silent". The rider can log in on another device. Events already synced are kept. Ops can mark with proof and a reason | POC |
| E-40 | Offline event and an ops manual mark conflict | The physical event with the earlier device timestamp wins. The conflict is shown to ops and audited | POC |
| E-41 | Rider's device clock is wrong | Server records receive-time and device-time. Device times outside the route window, or in the future, are clamped and flagged. Server-time offset captured at route start | POC |
| E-42 | Rider no-show | "Rider not started" alert. Ops reassigns the route to a standby rider. Lateness fault = rider / logistics | POC |
| E-43 | One kitchen late on a multi-kitchen route | Rider waits up to 10 min (configurable) and then continues. The late kitchen's meals go on a second run or another rider. Fault = kitchen for the delay | POC-lite (ops decides) |
| E-44 | Boxes swapped between two customers | Wrong-meal incident. If the diets differ → Severity-1. Rider fault unless labels were missing (then kitchen fault) | POC |
| E-45 | Spillage or damage in transit | Rider reports with a photo. Customer credited. Fault per cause (packing = kitchen, handling = rider) | POC |
| E-46 | Heavy rain or a strike | Ops declares force majeure for the zone and window. Compensation is borne by Dabba (BR-10). Lateness thresholds relaxed, or a message sent | POC |
| E-47 | Customer says "not received", but delivery proof exists | Ops reviews the photo and timestamp. Credit given as goodwill, or the claim is declined with evidence. Repeat claims are flagged | POC-lite |
| E-48 | Reception closed or refuses to accept | Follow the address fallback, else call the customer. If unresolved → `failed – customer side`. No credit if the customer's instructions were wrong (Proposed); otherwise platform fault | POC |

### 8.6 Boxes

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-49 | Customer doesn't return boxes for 7 days | Reminders and then a box charge (BR-17). Reversed when returned | FULL |
| E-50 | Customer cancels while holding boxes | Final pickup scheduled. Any charge is deducted from the refund, with consent shown at cancellation | FULL |
| E-51 | Box returned damaged | Rider marks it damaged. Charge per policy (TBD). Box retired from inventory | FULL |
| E-52 | Kitchen runs out of boxes | Low-stock alert from the box ledger. Top-up delivered with the next route | FULL |

### 8.7 Compensation and attribution

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-53 | Kitchen ready late **and** rider picks up late | Delay split by minutes attributable to each (BR-09). Costs shared within caps | POC |
| E-54 | Timestamps missing (sync never happened) | Ops decides. Default = platform fault (Dabba expense). Neither party is penalised without evidence | POC |
| E-55 | Deductions exceed the cook's weekly payout | Capped at 10% of payout (BR-10). Excess → Dabba expense. **Never** a negative recovery from the cook | POC |
| E-56 | Cook disputes a deduction | Dispute workflow (INC-06). If upheld → reversal entry, and it shows in the next statement | FULL |
| E-57 | Customer gets compensation on several meals in the same cycle | Monthly compensation cap per customer (Proposed: 3 meal values). Beyond that → manual review | FULL |

### 8.8 Trials, referrals and fraud

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-58 | Same person, new phone number, same flat | Address-similarity match → review queue. Trial blocked once confirmed | POC-lite |
| E-59 | Same person, new phone, different office, same card or UPI | Payment-instrument fingerprint match → blocked | FULL |
| E-60 | Flatmates each want a trial | Same address = one trial per address (Proposed), or allowed with ops approval. **Client decision needed** | POC |
| E-61 | Self-referral (own second number) | Blocked by device and address match. No reward | FULL |
| E-62 | Referee cancels during the first paid cycle | No reward until the first paid cycle completes (BR-14) | FULL |

### 8.9 Finance and ledger

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-63 | Payment on the 31st, gateway settlement on the 2nd | Sits in Gateway Clearing. Month-end close shows it as in-transit, not a variance | POC |
| E-64 | Gateway deducts fees at settlement | Fee posted to Gateway Fees on matching. Net vs gross reconciled | POC-lite |
| E-65 | Cook payout bounces (wrong account) | Payable restored. Cook notified to fix their bank details. Retry next run. Nothing is lost from the ledger | POC |
| E-66 | Partial refund and promo credit in the same cycle | Separate buckets. Promo is never refunded as cash | POC |
| E-67 | Rounding on commission across 22 meals | Per-line rounding, half-up. Statement total = Σ lines. No unexplained paise | POC |
| E-68 | Manual correction needed | Only through a reversal entry plus a new entry, with maker-checker and a reason. No edits or deletes | POC |
| E-69 | Rule changed mid-month (e.g. compensation matrix) | Versioned rules. Each meal-day uses the version effective on its date | POC-lite |

### 8.10 Identity, data and ops

| # | Scenario | Expected behaviour | Phase |
|---|---|---|---|
| E-70 | Customer requests account deletion with an active subscription and credit | Must cancel first (refund processed). Then PII is anonymised and financial records retained | FULL |
| E-71 | Rider or cook sees a customer's phone number | Numbers are masked (call bridging). Rider sees name, drop point and instructions only | POC-lite (rider sees the number, FULL masks it) |
| E-72 | Two ops agents resolve the same incident | First claim wins. The second agent sees it as read-only | FULL |
| E-73 | Daylight saving / time zones | Not applicable (IST only). Store UTC, display IST | POC |
| E-74 | The cut-off lock job fails or runs twice | Idempotent. Alert on failure. Manual re-run is safe | POC |

---

## 9. Non-functional requirements

| Area | Requirement | POC | Full |
|---|---|---|---|
| **Availability** | Uptime during the critical window 06:00–14:00 IST | Best effort, with monitoring | 99.9% in the window, 99.5% overall |
| **Performance** | API p95 latency | < 800 ms | < 300 ms |
| **Scale** | Meals per day | 150 | 2,000 at launch, designed for 20,000 (10×) |
| **Offline** | Rider actions work with zero connectivity. Sync on reconnect | Text events | Plus photos, route cache, conflict handling |
| **Sync** | Time to sync after connectivity returns | < 60 s | < 15 s |
| **Alert latency** | Trigger → ops notified | < 2 min | < 30 s |
| **Data integrity** | Ledger is append-only. Every money event in a DB transaction with its business event (outbox pattern) | ✔ | ✔ plus daily automated integrity check |
| **Concurrency** | Capacity enforced at DB level (no oversell) | ✔ | ✔ |
| **Security** | TLS everywhere. Encryption at rest. RBAC. 2FA for the ops console. Secrets in a vault. OWASP MASVS for the apps | ✔ (no 2FA in POC acceptable) | ✔ plus pen-test before launch |
| **Privacy** | DPDP Act 2023: consent, purpose limitation, deletion, data minimisation. PII masking in logs | Consent plus masking | Full compliance plus DPO process |
| **Payments compliance** | No card data stored (gateway tokenisation). Closed-loop wallet (PAY-07) | ✔ | ✔ plus legal sign-off |
| **Audit** | Who, what, when for every state change and override. Kept ≥ 8 years for financial records | ✔ | ✔ |
| **Usability** | Cook app usable by low-literacy users. Rider app one-handed with large tap targets | Hindi | Plus regional languages and voice |
| **Accessibility** | WCAG 2.1 AA for the customer app and ops console | Basic | AA |
| **Observability** | Structured logs, metrics, tracing. Business monitors (meals locked vs delivered) | Logs plus basic metrics | Full, plus on-call |
| **Backup / DR** | Point-in-time recovery for the DB | Daily backup | PITR. RPO ≤ 5 min, RTO ≤ 1 h |
| **Device support** | Low-end Android (2 GB RAM, Android 9+) for cooks and riders | ✔ | ✔ |

---

## 10. Integrations

| Integration | Purpose | POC | Full |
|---|---|---|---|
| Payment gateway (e.g. Razorpay or Cashfree) | Collections, refunds, webhooks | One-time payments | Plus UPI Autopay / e-mandate subscriptions |
| Payouts (e.g. RazorpayX or Cashfree Payouts) | Cook and rider payouts | Manual bank transfer, UTR recorded | API payouts plus status webhooks |
| Bank account verification | Penny-drop for cooks and riders | Manual | API |
| Maps / geocoding | Address capture, zones, routing, ETA | Geocoding plus zone check | Plus route optimisation and ETA |
| SMS / WhatsApp Business API | Notifications, OTP | ✔ | ✔ plus template management |
| Push (FCM / APNs) | App notifications | ✔ | ✔ |
| Call masking | Rider ↔ customer calls | — | ✔ |
| Accounting export | Tally or Zoho | CSV | Native format |

---

## 11. Assumptions, constraints and dependencies

**Assumptions:**
1. Lunch only, working days only.
2. Single city at launch.
3. One kitchen per cook.
4. A cook's menu is the same for all of that cook's subscribers on a given day, except for diet variants.
5. Steel boxes are owned by Dabba.
6. Riders are managed by Dabba: employed or gig, but on Dabba's app (Q8).
7. Prices are inclusive of any applicable taxes, to be confirmed with the CA.

**Constraints:**
1. Ops is three people, so automation must cover the routine day.
2. Cooks may be low-tech.
3. Basements have no network.

**Dependencies:**
1. The client's decisions on §12.
2. Gateway and payouts account (KYC) set up by the client.
3. A WhatsApp Business account and templates approved.
4. Legal and CA opinion on wallet and tax treatment.
5. Pilot data handed over.

---

## 12. Open decisions (must close before build sign-off)

| # | Decision | Owner (expected) | Blocks |
|---|---|---|---|
| Q1 | Launch scale: **15 or 50 cooks**? (2,000 ÷ 15 is about 133 meals per cook, unrealistic) | Aniruddha | Capacity, standby buffer, routing |
| Q2 | Timeline and budget (the call cut off at "can we get it by…") | Aniruddha | Phasing |
| Q3 | Commission rate, delivery fee (if any), price guidance | Aniruddha, Shatakshi | BR-12, FIN |
| Q4 | Cut-off time and grace-skip count and funding (BR-01 to BR-03) | Aniruddha, Rahul | CHG, FIN |
| Q5 | Compensation matrix and deduction caps (BR-08, BR-10) | Aniruddha, Rahul, Mitul | INC, FIN |
| Q6 | Price change during an active subscription (BR-11) | Aniruddha | SUB |
| Q7 | Shared-subscription rules, and trials for flatmates (E-60) | Aniruddha | GRP, PRM |
| Q8 | Rider model: employed, gig, or third-party | Mitul | DLV, FIN (rider payable) |
| Q9 | Box charge or deposit model | Mitul, Shatakshi | BOX |
| Q10 | Cut-off and deadline times per zone. Mon–Fri vs Mon–Sat | Rahul | ORD, DLV |
| Q11 | GST / TCS treatment and invoicing entity (CA) | Shatakshi | FIN-08 |
| Q12 | Cook compliance: FSSAI, KYC level | Aniruddha | ACC-04 |
| Q13 | Notification channels and languages | Rahul | NTF, CKA-10 |
| Q14 | POC scope and zone: confirm §3.3 | All | Everything |

---

## 13. Risks

| Risk | Impact | Mitigation |
|---|---|---|
| Guarantee without spare capacity | Missed meals and broken promise | Standby slots, a zone buffer alert (ORD-03), a force-majeure policy |
| Lenient cancellations hurt cooks | Cook churn (as in the pilot) | Cook paid for every locked meal (BR-02). Dabba funds goodwill from commission |
| Allergen incident | Health harm, reputation | Hard filters, publish-time conflict checks, labels, Severity-1 process |
| Money mismatch | Losses, audit issues | Double-entry ledger from the POC, reconciliation gates, maker-checker |
| Rider app unusable in dead zones | Wrong statuses, disputes | Offline-first design (DLV-05/06) tested in a real basement |
| Low cook tech literacy | Missed menus and check-ins | Simple UI, Hindi, WhatsApp fallback, ops-assisted onboarding |
| Regulatory (wallet, tax, food safety) | Penalties, rework | Early legal and CA review. Closed-loop wallet. FSSAI capture |
| Scope (four apps plus finance) vs timeline | Delay | POC-first phasing (§3.3), with POC-lite manual fallbacks |

---

## 14. Traceability: call → requirements

| What was said on the call | Requirements |
|---|---|
| Find a cook nearby and subscribe monthly, paid in advance | DSC-01..03, SUB-01..05, PAY-01 |
| Skip a day, pause for holidays, send to another office, "as long as they tell us in time" | CHG-01..09, BR-01..03 |
| "Cooks go to the market early" / "who pays for the sabzi" | BR-01..03, CKA-06 |
| "Customer should only pay for what they actually get" | BR-04, PAY-02..03, FIN-03 |
| Allergies (peanut), Jain (no onion or garlic) | ACC-03, DIET-01..07, BR-07 |
| Flatmates or a family share one subscription | GRP-01..06 |
| Cook publishes a weekly menu and capacity, "never push more" | CKA-01..02, BR-05, ORD-02 |
| Guaranteed lunch every working day | BR-06, SUBST-01..08 |
| Cook sick, gas cylinder finished, festival → "system should just handle" | CKA-04..05, SUBST-*, E-32..37 |
| Cooks paid weekly, set their own prices | BR-11, BR-20, FIN-04, CKA-03, CKA-08 |
| Multi-kitchen pickup, before lunch | DLV-01..03, §5 clock |
| Steel boxes lost | BOX-*, BR-17, DLV-10 |
| Offices block riders past reception | ACC-01 (drop point), DLV-04, E-20, E-48 |
| No network in the basement, app hangs | DLV-05..07, E-38..41 |
| Commission on every meal | BR-12, FIN-02..03 |
| Free trial, abused four times | BR-13, PRM-01..03, E-58..60 |
| Referral reward (undecided) | BR-14, PRM-04 |
| Fair compensation, at-fault party pays, rider vs kitchen blame | BR-08..10, INC-*, E-53..57 |
| Ratings, with fairness for new cooks | RAT-*, BR-16 |
| Know about a problem before the customer calls, replace WhatsApp | OPS-01..03, §7.18.1 |
| Books must tally to every rupee | FIN-*, E-63..69 |
| Customer, cook, rider and ops apps | §2, §3 |

**Mapping to the short-plan IDs** (`dabba-brd-plan.md`):

| Short plan | Here |
|---|---|
| CU-01 | DSC |
| CU-02 | SUB |
| CU-03/04/05 | CHG |
| CU-06 | BR-04, PAY |
| CU-07 | DIET |
| CU-08 | GRP |
| CU-09/10 | PRM |
| CU-11 | INC |
| CU-12 | RAT |
| CK-01 | CKA-01, DIET |
| CK-02 | CKA-02, ORD |
| CK-03 | CKA-03 |
| CK-04 | CKA-04/05, SUBST |
| CK-05 | CKA-06 |
| CK-06 | FIN-04, CKA-08 |
| RD-01 | DLV-01/02 |
| RD-02 | BOX |
| RD-03 | DLV-04 |
| RD-04 | DLV-05..07 |
| RD-05 | INC-03 |
| OP-* | OPS |
| FN-* | FIN |

---

## 15. Next steps (FDE)

1. **Validation session** (90 min, all stakeholders): walk through §3.3 (POC scope), §5 (clock) and §6 (rules). Close Q1–Q14.
2. **Collect pilot artefacts**: WhatsApp ops logs, the finance sheet for the mismatched month, the cook list with capacities, delivery logs and box counts.
3. **Freeze BR-01 to BR-12** with signed-off values. Update this document to v0.2.
4. **Produce from v0.2:**
   - user-story backlog with acceptance criteria (per ID);
   - state machine for the meal-day and the subscription;
   - ledger posting-rules specification;
   - low-fidelity flows for the four apps.
5. **De-risk spikes during POC setup:**
   - offline rider sync in a real basement;
   - concurrency-safe capacity reservation;
   - ledger plus gateway reconciliation.
6. **POC plan and estimate**, then a go/no-go against the POC exit criteria (§3.3) before Full.
