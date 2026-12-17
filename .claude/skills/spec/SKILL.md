---
name: spec
description: Write the technical design spec for an approved requirement (REQ-NNN), covering the data model and migrations, API contract, UI screens and states, authorisation, edge cases and failure modes, observability, a test plan that maps every acceptance criterion to tests, and rollout, for a React + Node + PostgreSQL + AWS stack. Use for /spec, or when asked to design, spec or plan the technical solution for a requirement.
argument-hint: <REQ-NNN>
---

# Technical spec for a requirement

Create or update `docs/04-specs/REQ-NNN-spec.md` from `template.md` in this folder.

## Steps

1. **Load the context.**
   - The REQ file `docs/03-requirements/REQ-NNN-*.md`. If its status is not `Approved`, warn and ask whether to continue (the spec will be marked `Provisional`).
   - Its module file, the BRs it references, the related ADRs (`docs/adr/`) and the decisions log.
   - The module test plan (`docs/05-test-plans/M-NN-test-plan.md`) and the screens (`docs/06-design/modules/M-NN-*/`), if they exist: the spec's test plan maps ACs to those `TC-NNN`s and its UI section uses those `SCR-NNN`s and testids.
   - Any existing code in the impacted areas. Read it before designing, and **reuse existing patterns**: services, repositories, error envelope, shared schemas.
   - The stack rules in `.claude/rules/` (backend, database, frontend, testing, infra). The spec must follow them.
2. **Design**, filling every section of the template:
   - **Data model**: tables and columns with types, constraints, indexes, and the migration outline (up and down). Money and time follow `database-postgres.md`.
   - **API contract**: for each endpoint, the method and path, auth and role, request and response schemas (named zod schemas in `packages/shared`), error codes, and idempotency.
   - **Business logic**: the service methods, which BR each one enforces, transaction boundaries, and concurrency handling.
   - **UI**: screens and components, their states (loading, empty, error, success), and validation.
   - **Events, jobs and notifications**, if any.
   - **Edge cases and failure modes**: each with its expected behaviour.
   - **Security and privacy**: authz checks, personal data touched, audit entries.
   - **Observability**: logs, metrics, alerts.
   - **Test plan**: a table that maps **every AC** to its `TC-NNN`s (from the module test plan), level and test name. Nothing is left unmapped. If there is no test plan yet, suggest `/test-plan M-NN` and map ACs to proposed test names.
   - **Rollout**: feature flag, migration order, backfill, rollback.
3. **Decisions.** For any choice that is architectural or hard to reverse (a new library or service, a new AWS resource, a data-model pattern, an integration approach), list it under "Decisions needed" and suggest `/adr "<title>"`. Don't bury it in the spec.
4. **Unknowns** become `Q-NNN` entries (appended to `docs/open-questions.md`) and are marked in the spec. Never invent numbers or rules.
5. **Link it**: update the REQ's Links section and the Spec column in `docs/03-requirements/index.md`.
6. **Report** the path, the endpoints and tables added, the ADRs suggested, the open questions, and the implementation order (migration → shared schemas → repository → service → API → UI → tests). Next step: `/task-plan M-NN` once the module's specs are reviewed.
