# M-NN <Module name>: task plan

| | |
|---|---|
| **Status** | Draft / Planned / In progress / Done |
| **Source** | REQ-NNN … · specs `docs/04-specs/…` · test plan `docs/05-test-plans/M-NN-test-plan.md` · screens SCR-NNN … |
| **Owner** | FDE |
| **Last updated** | YYYY-MM-DD |

## 1. Build waves

| Wave | Tasks (parallel) | Unblocks |
|---|---|---|
| 1 | T-001 (migration), T-002 (shared schemas) | 2 |
| 2 | | |

Critical path: T-… → T-… → T-…

## 2. Tasks

| T | Title | REQ | Layer | TCs owned | Depends on | Size | Status |
|---|---|---|---|---|---|---|---|
| T-001 | | REQ-NNN | migration / shared / repo / service / api / web-client / ui / e2e / infra | TC-… | — | S/M | To do |

### T-001: <title>
- **REQ / ACs:** REQ-NNN/AC-1, AC-2
- **Layer:** migration
- **Touches:** `db/migrations/…`, …
- **TCs owned:** TC-…
- **Depends on:** —
- **Branch:** `feat/REQ-NNN-T-001-<slug>`
- **Done when:** owned TCs pass · lint/typecheck/test green · migration tried up and down · spec still matches

## 3. TC ownership check

| TC | Task |
|---|---|
| TC-001 | T-004 |

Unowned TCs: <none / list>

## 4. Risks and open questions

| Item | Impact | Action / Q |
|---|---|---|
