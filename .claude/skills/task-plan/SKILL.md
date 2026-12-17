---
name: task-plan
description: Plan the module-wise development tasks for one module (M-NN) from its approved REQs, specs, test plan and screens - T-NNN tasks split by layer (migration, shared schema, repository, service, API, UI, e2e, infra), each owning specific TC ids, with dependencies, size, branch name and done criteria, in a valid build order, plus the module task board. Use for /task-plan, or when asked to break a module or spec into tasks, plan the sprint, or plan development.
argument-hint: <M-NN> [REQ-NNN …]
---

# Module task plan

Create or update `docs/07-tasks/M-NN-tasks.md` from `template.md` in this folder, and update `docs/07-tasks/index.md` (the task board).

## Inputs
- `$ARGUMENTS`: the module id, optionally limited to some REQs.
- Gate check (warn and ask before continuing if any fails):
  - each REQ is `Approved`
  - each REQ has a spec in `docs/04-specs/` (status Reviewed, or Draft with the user's OK)
  - the module test plan exists, and its coverage has no gaps
  - for UI REQs, screens exist and the UX review has no Blocker
- Read: the specs (implementation order, data model, API contract), the test plan (TCs and levels), the screens (testids), existing code (reuse patterns; don't plan what already exists), ADRs.

## Steps

1. **Next id**: the highest `T-NNN` in `docs/07-tasks/` + 1 (project-wide).
2. **Split each REQ into tasks by layer**, following the spec's implementation order:
   `migration → shared (zod schemas, DTOs) → repository → service (BR logic) → API route → web API client/hooks → UI screen(s) → e2e specs → infra/config`.
   - Merge thin layers when the change is small (one task can cover repository + service for a trivial read). A task is ≤ 1 day (S) or 2–3 days (M); split anything bigger.
   - Shared platform pieces (auth middleware, audit log, notification adapter) used by several REQs become their own tasks, built once, owned by the module that owns the entity.
3. **Assign TCs**: every TC in the module test plan is owned by exactly one task (the one whose code makes it pass). Unit/integration TCs go to the layer task; `e2e-ui` TCs go to the e2e task, which depends on the UI and API tasks. List unowned TCs and fix them.
4. **Dependencies**: each task names the `T-NNN`s it needs. Check there's no cycle and that no P1 task depends on a P2 task. Produce a build order (waves of tasks that can run in parallel).
5. **Each task** records: title, REQ(s), layer, files/areas likely touched, TCs owned, depends on, size (S/M), branch `feat/REQ-NNN-T-NNN-<slug>`, done criteria (the TCs pass + lint/typecheck green + spec updated if it drifted).
6. **Update** the task board `docs/07-tasks/index.md` (one row per task, status `To do`) and the **Tasks** column of `docs/03-requirements/index.md`. Log new questions.
7. **Report**: tasks per REQ and layer, build waves, the critical path, unowned TCs (should be none), risks, and the next step: `/build-task T-NNN` for the first task of wave 1.
