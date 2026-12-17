---
name: test-plan
description: Plan detailed test cases for a module (M-NN) or a single requirement (REQ-NNN) - a TC-NNN catalogue mapping every acceptance criterion and business rule to positive, negative, edge, security and accessibility cases at the right level (unit, integration, API, e2e-ui, manual), with preconditions, steps, synthetic data and expected results, plus end-to-end journeys (J-NN), smoke/regression tags and an AC-to-TC coverage matrix. Use for /test-plan, or when asked to write test cases, a test plan, QA scenarios or a regression suite.
argument-hint: <M-NN | REQ-NNN>
---

# Test plan (test-case catalogue)

Create or update `docs/05-test-plans/M-NN-test-plan.md` from `template.md` in this folder, and update `docs/05-test-plans/index.md`. For a single `REQ-NNN`, update the plan of its module (create it if missing).

## Inputs
- `$ARGUMENTS`: `M-NN` (all REQs of the module) or `REQ-NNN`.
- Gate check: the REQs should be `Approved`. Draft REQs get TCs marked `Provisional`; say so.
- Read: the REQ files, the module file and story map, the BRs and NFRs they cite, the spec if it exists (for API paths and error codes), the screens in `docs/06-design/index.md` if any (for `SCR`/testids), and the existing plan (keep TC ids stable).

## Steps

1. **Next ids**: the highest `TC-NNN` and `J-NN` in `docs/05-test-plans/` + 1. Ids are project-wide; never renumber. A TC for a withdrawn AC gets status `Withdrawn`.
2. **Derive TCs per AC.** For every `REQ-NNN/AC-N`:
   - at least one **positive** TC (the AC as written)
   - at least one **negative** TC per REQ (invalid input, wrong state, permission denied, dependency failure)
   - **edge** TCs where the AC or BR has a boundary: limits, cut-off times, timezone/date boundaries (IST vs UTC, month end), zero/one/many, concurrency (two requests at once), idempotency (same request twice)
   - **BR** TCs: each business rule the REQ applies is tested where it is enforced (unit on the service) and where the user sees it (e2e-ui or API)
   - **security** TCs for any endpoint touching another user's data (IDOR), money or auth
   - **a11y** TC for each new screen (axe + keyboard path)
   - Unknown numbers stay `<TBD: Q-NNN>`. Never invent a limit to make a TC concrete.
3. **Pick the level** for each TC, the lowest that proves it:
   | Level | Proves | Lives in |
   |---|---|---|
   | unit | Pure rules, service logic, hooks, components | `apps/*/src/**/*.test.ts(x)` |
   | integration | API + real Postgres, transactions, constraints | `apps/api/src/**/*.int.test.ts` |
   | api | Contract: status codes, error envelope, auth | `apps/api/src/**/*.int.test.ts` (or Postman collection) |
   | e2e-ui | What the user sees across screens | `e2e/tests/<module-slug>/*.spec.ts` |
   | manual | Visual/operational checks that can't be automated | the TC's steps |
4. **Write each TC**: title, linked `REQ/AC` and `BR`, level, type, priority (P1 = blocks release), preconditions, numbered steps, synthetic test data, expected result, tag (`@smoke` / `@regression`), automation target file. Test data is synthetic; never copy client data.
5. **Journeys** (`J-NN`): chain the TCs that form the module's critical user flows (from the story map's P1 slice) into end-to-end journeys across screens and personas, e.g. *customer skips tomorrow → cook's count drops → rider manifest updates*. Mark which are `@smoke`.
6. **Coverage matrix**: every AC → its TCs. Every REQ → has a negative TC (yes/no). Every BR in scope → its TCs. List gaps and fix them before finishing.
7. **Update** `docs/05-test-plans/index.md` (counts, gaps, automated vs manual), and the **TCs** column of `docs/03-requirements/index.md`. Append new questions to `docs/open-questions.md`.
8. **Report**: TC counts by level and type, journeys, coverage gaps (should be zero), TBDs, and the next step: `/module-layout M-NN` (if UI) or `/spec REQ-NNN`, then `/task-plan M-NN`.
