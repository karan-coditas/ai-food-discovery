---
name: build-task
description: Implement one planned build task (T-NNN) test-first - write the tests for the task's TC ids (named REQ-NNN/AC-N TC-NNN), implement the code following the stack rules and the spec, run lint, typecheck and tests, get an independent check from the test-verifier agent that every owned TC is covered and passing, then update the task board and traceability and prepare a REQ-prefixed commit. Use for /build-task, or when asked to build, implement or code a task.
argument-hint: <T-NNN>
---

# Build one task (test-first)

## Inputs
- `$ARGUMENTS`: a task id. If none is given, show the `To do` tasks of the current wave from `docs/07-tasks/index.md` whose dependencies are `Done`, and ask.
- Gate check: the task exists in a module task plan; its REQ is `Approved`; its dependencies are `Done`. If not, stop and say what is missing. (Golden rule 1: no code without a REQ.)
- Read: the task, its REQ and ACs, the spec sections it implements, the TCs it owns (full steps from the test plan), the screens/testids for UI tasks, the relevant `.claude/rules/*`, and the existing code in the touched areas (reuse its patterns).

## Steps

1. **Branch**: if on the default branch or another task's branch, create `feat/REQ-NNN-T-NNN-<slug>` (ask first if there are uncommitted changes).
2. **Status**: set the task to `In progress` on the board.
3. **Tests first.** For each owned TC, write the test at its level, named `REQ-NNN/AC-N TC-NNN: <behaviour>` (add `BR-NN` when it tests a rule). Run them and confirm they **fail for the right reason** (not a syntax or import error).
   - unit: next to the code (`*.test.ts(x)`); integration/api: `*.int.test.ts` against the compose Postgres; e2e-ui: leave to `/e2e-ui` unless this is the e2e task.
   - Synthetic data only. Control the clock (IST/UTC boundaries) and randomness.
4. **Implement** the smallest code that makes them pass, following the spec and rules: layering, zod at the edge, error envelope, BR comments (`// BR-03: …`), transactions, idempotency, authz in the service, PII-safe logs, tokens and testids in UI.
   - Anything outside the task's scope that you notice becomes a `Q-NNN` or a note for a new REQ, not a silent fix.
   - A missing number or rule stops the work for that AC: ask, or log a `Q-NNN` and mark the test `.skip` with the question id (never invent it).
5. **Run the gates**: `npm run lint`, `npm run typecheck`, `npm run test` (and `npm run db:migrate:down && npm run db:migrate` when the task has a migration). Fix until green. Never weaken or delete a test to pass.
6. **Independent check**: hand the task id, its TC list, and the changed files (`git diff --name-only`) to the **`test-verifier`** agent. Fix anything it reports and re-run it until it passes.
7. **Spec drift**: if the code had to differ from the spec, update the spec in the same change and say why.
8. **Update**: task → `In review` on the board (with branch), the test plan's TC statuses → `Automated`, the requirements index (status `In build`, PR/tests column), new questions.
9. **Commit** (only if the user wants it now): `REQ-NNN: <what changed> (T-NNN)`, with the attribution trailer. Do not push unless asked.
10. **Report**: tests written (by TC), gates result, verifier verdict, spec changes, open questions, and the next step: `/review-task T-NNN`, and `/e2e-ui` once the UI and API tasks of a journey are done.
