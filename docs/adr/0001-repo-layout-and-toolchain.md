# ADR-0001: Repository layout and engineering toolchain

| | |
|---|---|
| **Status** | Accepted |
| **Date** | 2026-12-17 |
| **Deciders** | FDE lead |
| **Related** | D-001 (platform scaffold waiver) · D-002 · ADR-0002 · ADR-0003 |

## Context
The engagement needs a working codebase before the first REQ is built, so each task can be implemented, tested (unit, integration, Playwright) and reviewed in CI from day one. The stack was fixed at React + Node/TypeScript + PostgreSQL + AWS + Docker (`CLAUDE.md` §1). Still open: the framework, migration tool, test tools and monorepo mechanics. This is an internal engineering choice with no client-facing business rule in it. Hosting/IaC (ADR-0002) and the mobile delivery approach (ADR-0003) are deliberately left open.

Constraints: small team, fast onboarding, strong typing shared between api and web (zod), SQL-first data modelling (money, ledger, constraints; `.claude/rules/database-postgres.md`), real-Postgres integration tests, and headless UI automation.

## Options considered

### Option 1: npm workspaces + Fastify + node-pg-migrate (SQL) + Vitest + Playwright + GitHub Actions
- **Pros:** No extra monorepo tool; Fastify is fast, typed, has `inject()` for tests and a plugin model for helmet/cors; SQL migrations keep full control of constraints, locks and append-only tables; Vitest covers both api and web; Playwright gives headless desktop + mobile projects and axe integration; the repo is already on GitHub.
- **Cons:** No ORM (repositories hand-write SQL); npm workspaces have no task caching.
- **Cost / effort:** Low. Scaffold done in one pass.
- **Risk:** Low. Every piece is mainstream and replaceable.

### Option 2: NestJS + Prisma + Jest + Turborepo
- **Pros:** Batteries included (DI, modules), Prisma schema and client generation, Turborepo caching.
- **Cons:** More framework surface to learn; Prisma migrations are weaker for CHECK constraints, partial indexes and row-lock patterns the ledger/capacity rules need; Jest is slower than Vitest with ESM.
- **Cost / effort:** Medium.
- **Risk:** Medium (abstraction mismatch with SQL-heavy integrity rules).

### Option 3: Express + Knex + Mocha/Chai
- **Pros:** Very familiar.
- **Cons:** Weaker typing; Express 5 ecosystem is thinner on schema-first patterns; more glue to write.
- **Cost / effort:** Low–medium.
- **Risk:** Low, but slower long-term.

## Decision
**Option 1.** npm workspaces (`packages/shared`, `apps/api`, `apps/web`, `e2e`), Node 22, TypeScript 6 strict (typescript-eslint doesn't yet support TS 7), Fastify 5 + zod 4, `pg` with repository classes, node-pg-migrate with SQL files in `db/migrations/`, React 19 + Vite 8 + React Router + TanStack Query, Vitest (+ Testing Library, jsdom), Playwright with `@axe-core/playwright`, ESLint 9 flat config + Prettier, Docker multi-stage images, docker compose for local Postgres, GitHub Actions for CI (lint → typecheck → unit → integration → e2e → image build → audit + Trivy, plus CodeQL). UUID primary keys via `gen_random_uuid()` (pgcrypto baseline migration).

## Consequences
- **Positive:** Each task can follow test-first with real Postgres; CI enforces the Definition of Done gates; the same `data-testid`s flow from prototypes to React to Playwright.
- **Negative / trade-offs:** Hand-written SQL in repositories (mitigated by the database rule and code review); no build caching until the repo grows (Turborepo can be added later without restructuring).
- **Follow-ups:** ADR-0002 (hosting + IaC) before any CD; ADR-0003 (mobile delivery) before building Customer/Cook/Rider screens; an auth ADR before the first authenticated endpoint; revisit TS 7 when typescript-eslint supports it.
