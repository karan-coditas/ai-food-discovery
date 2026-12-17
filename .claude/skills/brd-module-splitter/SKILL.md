---
name: brd-module-splitter
description: Split a BRD or discovery requirements doc into delivery modules (bounded contexts / epics), each with its requirement IDs, business rules, owned entities, APIs and events, dependencies and phase, plus an index with a dependency matrix, build order, MVP phasing and a coverage check that every requirement lands in exactly one module. Use for /brd-module-splitter, or when asked to break a BRD into modules, epics or workstreams.
argument-hint: <path to BRD or discovery doc>
---

# BRD → modules

Split a requirements doc into cohesive, buildable modules. Output: `docs/02-brd/modules/M-NN-<slug>.md` (one per module, from `module-template.md`) plus `docs/02-brd/modules/index.md`.

## Inputs
- `$ARGUMENTS`: the path to the BRD or discovery doc. If none is given, use the newest file in `docs/02-brd/`, then `docs/01-discovery/`, and confirm the choice.
- If `docs/02-brd/modules/index.md` already has modules, **update** them: keep the existing `M-NN` ids, add new ones, and mark removed modules `Withdrawn` rather than deleting them.

## How to split

1. **List every requirement ID** in the source (persona IDs, `BR-NN`, `NFR-NN`). This list drives the coverage check.
2. **Find the core entities** and who owns them (who creates them and changes their state). Modules form around entities and their lifecycle, **not around personas or screens**. One persona's app usually draws on several modules.
3. Group the requirements so that each module:
   - owns its entities and their state changes (one writer per entity)
   - has a clear purpose that fits in one sentence
   - talks to other modules through named APIs or events, never through their tables
   - can be built and tested mostly on its own
4. Typical module shapes, as a guide only. Use the domain's language:
   - identity and access
   - catalogue or listings
   - ordering or subscription
   - scheduling or allocation
   - fulfilment or logistics
   - payments and ledger
   - payouts or settlement
   - notifications
   - ops console
   - reporting and reconciliation
   - admin and onboarding
5. Put **cross-cutting NFRs** (security, audit, observability) in a `Platform` module, *and* list them as constraints in each module they affect.
6. **Business rules** go to the module that enforces them. Modules that consume a rule list it under Dependencies.
7. Give each module a **phase** (P1/P2/P3), based on the requirements' MoSCoW priorities and its dependencies. A P1 module must not depend on a P2 module.

## Coverage check (mandatory)
- Every requirement ID from step 1 appears as **primary** in exactly one module.
- List the **orphans** (in no module) and **duplicates** (primary in more than one) in `index.md`, and resolve them before finishing, or justify them.
- A module that only references a requirement owned by another module lists it under "Related", not "In scope".

## `index.md` structure
1. Header table (Status, Source doc, Last updated)
2. Module list: `M-NN | Name | Purpose | Phase | # reqs | Key entities | Status`
3. **Dependency matrix**: rows depend on columns; mark `●` for a hard dependency and `○` for a soft one (event or report only)
4. **Build order**: a topological order of the dependencies, grouped by phase
5. **MVP phasing**: what goes into P1, P2 and P3, and why
6. **Coverage check** result: totals, orphans, duplicates
7. **Open questions** raised by the split, also appended to `docs/open-questions.md`

## Finish
Report the number of modules, the P1 module list, the coverage result, and the paths written. Suggest `/story-map M-NN` to break the first P1 module into stories and REQs.
