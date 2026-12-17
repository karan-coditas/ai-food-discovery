# M-NN <Module name>: test plan

| | |
|---|---|
| **Status** | Draft / Provisional (REQs not approved) / Reviewed |
| **Source** | REQ-NNN … · story map `docs/02-brd/modules/M-NN-story-map.md` · spec(s) |
| **Owner** | QA / FDE |
| **Last updated** | YYYY-MM-DD |

## 1. Scope

| In scope (REQs) | Out of scope | Environments | Test data approach |
|---|---|---|---|
| REQ-NNN … | | local compose, CI | Synthetic seed per test (`e2e/fixtures/`, `apps/api/src/test/`) |

## 2. Test cases

| TC | Title | REQ/AC | BR | Level | Type | Pri | Tag | Status |
|---|---|---|---|---|---|---|---|---|
| TC-001 | | REQ-NNN/AC-1 | BR-NN | unit / integration / api / e2e-ui / manual | positive / negative / edge / security / a11y | P1/P2/P3 | @smoke / @regression | Planned / Automated / Manual / Withdrawn |

### TC-001: <title>
- **Covers:** REQ-NNN/AC-1 · BR-NN
- **Level / type:** e2e-ui · positive
- **Screen:** SCR-NNN (testids: `scr-nnn-…`)
- **Preconditions:** <state, seeded data>
- **Steps:**
  1. …
- **Test data:** <synthetic values>
- **Expected:** <observable result, incl. status codes / messages>
- **Automation:** `e2e/tests/<module-slug>/<file>.spec.ts` · test title `REQ-NNN/AC-1 TC-001: …`

<!-- repeat per TC; unit-level TCs can stay in the table only -->

## 3. Journeys

| J | Name | Personas | TCs in order | Tag |
|---|---|---|---|---|
| J-01 | | | TC-…, TC-… | @smoke |

## 4. Coverage matrix

| REQ | AC | TCs | Negative TC? |
|---|---|---|---|
| REQ-NNN | AC-1 | TC-001, TC-004 | ✔ (TC-004) |

| BR | TCs |
|---|---|

**Gaps:** <none / list>

## 5. Non-functional checks

| NFR | Check | Level / tool | TC |
|---|---|---|---|
| NFR-NN | e.g. p95 latency of manifest API | performance (k6 / Postman) | TC-… |

## 6. Open questions

| Q | Question | Blocks TCs |
|---|---|---|
