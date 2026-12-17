# M-NN <Module name>: screens

| | |
|---|---|
| **Status** | Draft / Provisional (REQs not approved) / UX reviewed |
| **Source** | REQ-NNN … · test plan `docs/05-test-plans/M-NN-test-plan.md` · `docs/06-design/design-system.md` |
| **Owner** | FDE · client product owner |
| **Last updated** | YYYY-MM-DD |

## 1. Screen inventory

| SCR | Name | Surface | Purpose | REQ/ACs | Entry from | Prototype |
|---|---|---|---|---|---|---|
| SCR-001 | | customer / cook / rider / console | | REQ-NNN/AC-1, AC-2 | | [`SCR-001-<slug>.html`](SCR-001-<slug>.html) |

Unmapped UI ACs: <none / list>

## 2. Flows

```mermaid
flowchart LR
  A[SCR-001 Home] -->|Skip tomorrow| B[SCR-002 Confirm skip]
  B -->|Before cut-off| C[Success toast]
  B -->|After cut-off| D[Error: cut-off passed]
```

## 3. Screen notes

### SCR-001: <name>
- **Data shown:** …
- **Actions:** … (testid `scr-001-…`)
- **Validation:** … (`<TBD: Q-NNN>` where unknown)
- **States:** loading · empty (<copy>) · error (<copy>) · success
- **Test ids:** `scr-001-…`, …
- **Open questions:** Q-NNN

## 4. Open questions

| Q | Question | Screens |
|---|---|---|
