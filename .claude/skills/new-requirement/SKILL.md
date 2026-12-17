---
name: new-requirement
description: Register a new build-ready requirement (REQ-NNN) from free text, a BRD requirement id (e.g. CU-03), or a module id (M-NN), with a source trace, user story, Given/When/Then acceptance criteria, business rules, out of scope, impact analysis across web, api, db and infra, open questions and status, and add it to the traceability index. Use for /new-requirement, or whenever the user asks to start, add, log or pick up a new requirement, feature, change request or story before coding.
argument-hint: <free-text description | BRD id like CU-03 | module id like M-02>
---

# New requirement intake

Create `docs/03-requirements/REQ-NNN-<slug>.md` from `template.md` in this folder, and register it in `docs/03-requirements/index.md`. **No code is written in this skill.**

## Steps

1. **Resolve the input** (`$ARGUMENTS`):
   - **A BRD id** (e.g. `CU-03`, `BR-02`): find it with `grep -rn "<id>" docs/01-discovery docs/02-brd`, and pull its text, notes, linked BRs and module.
   - **A module id** (`M-NN`): read the module file and list its in-scope requirements that don't have a REQ yet. Ask which one, or offer to create several (one REQ each).
   - **Free text**: search the docs for related BR or persona requirements and link them. If there are none, this is a **change request**: record the source (who asked, when, which channel) and ask for it if unknown.
   - **Nothing given**: ask what the requirement is.
2. **Check for duplicates.** Search `docs/03-requirements/` for REQs covering the same behaviour. If one exists, say so and offer to update it instead.
3. **Pick the id**: the highest `REQ-NNN` in `docs/03-requirements/` + 1 (start at `REQ-001`). Use a short kebab-case slug.
4. **Write the acceptance criteria**:
   - Given/When/Then, numbered `AC-1…`
   - cover the happy path, at least one negative or edge case, and each applicable business rule
   - every number in an AC (limits, times, amounts) comes from a source or a decision. If not, write `<TBD: Q-NNN>` and log the question.
   - mark ACs that can't be automated as `[manual]`
5. **Impact analysis.** Search the code (if any exists) for the entities, routes, components and tables involved: `grep -rniE "<entity>|<route>" apps packages db infra`. List:
   - the areas touched: Web / API / DB (new tables, migration?) / Infra / Shared contracts / Notifications / Reports
   - the existing files and modules likely to change
   - the risk to existing behaviour, and the tests that guard it
   - whether an **ADR** is likely (new tech, a new integration, a data-model choice that is hard to reverse)

   If there is no code yet, describe the impact at the area level.
6. **Status** starts as `Draft`. Ask the user if the ACs are approved. If so, set `Approved` and record who approved it (role) and the date in the header. The build gate in `CLAUDE.md` needs `Approved`.
7. **Update the indexes**:
   - Add a row to `docs/03-requirements/index.md`: `REQ | Title | Source ids | Module | Pri | Status | Spec | ADRs | PR/Tests`.
   - If there is a module file, add the REQ to its "Requirements derived" table.
   - Append new questions to `docs/open-questions.md`.
8. **Report** the REQ id and path, the number of ACs, the open questions (TBDs), the impact summary, and the next step: `/test-plan REQ-NNN`, then `/spec REQ-NNN` (UI changes also `/module-layout`). For a whole module at once, use `/story-map M-NN` instead.
