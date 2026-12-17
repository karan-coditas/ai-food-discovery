---
paths:
  - "**/migrations/**"
  - "**/*.sql"
  - "db/**"
  - "apps/api/src/db/**"
  - "apps/api/src/**/repositories/**"
---

# Database: PostgreSQL

## Migrations
- **Every schema change is a migration.** Never change the schema by hand in any environment.
- **Never edit a migration that has been applied** anywhere outside your machine. Write a new one instead.
- Every migration has a working **down**, or documents why it can't be reversed (and that needs sign-off).
- Changes that remove things (drop or rename a column or table) follow **expand → migrate → contract** across releases. Never drop in the same release that stops writing.
- Migrations are SQL files run by node-pg-migrate (ADR-0001), with `-- Up Migration` and `-- Down Migration` sections. Create them with `npm run db:migrate:create -- <verb>-<object>` (UTC timestamp prefix, e.g. `20261217100000000_create-subscriptions.sql`), and put the REQ id in a header comment.

## Types and modelling
- Primary keys: `uuid` (generated in the DB) or `bigint identity`. Pick one per project and record it in an ADR.
- **Money**: integer minor units (`bigint` paise/cents) or `numeric(12,2)`, **never `float`/`real`**. Store the currency when there can be more than one.
- **Time**: always `timestamptz`; store UTC and convert at the edges. Use `date` for calendar dates such as delivery days.
- Enums: a lookup table or a `text` + `CHECK` constraint. Avoid Postgres `ENUM` for values that will change.
- Every table has `created_at` and `updated_at` (`timestamptz not null default now()`).

## Integrity
- Declare **foreign keys** and **CHECK** constraints for every invariant that can be expressed. The DB is the last line of defence.
- Put `UNIQUE` constraints on natural keys and idempotency keys.
- **Index every FK** and every column used in frequent `WHERE`/`ORDER BY` clauses. Check with `EXPLAIN` on realistic data.
- **Money, ledgers and audit trails are append-only.** Correct them with reversing entries, never with `UPDATE`/`DELETE`. Balances are derived, or kept as checked snapshots.
- Soft delete (`deleted_at`) only when a requirement asks for it.

## Queries
- **Parameterised queries only.** Never build SQL by string concatenation with input.
- No `SELECT *` in application code.
- Concurrency-sensitive updates (capacity, balances, counters) use row locks (`SELECT … FOR UPDATE`) or conditional updates (`UPDATE … WHERE remaining >= $1`), and check the affected row count.
- Keep transactions short. Never hold one open across an external HTTP call.

## Data protection
- Identify personal-data columns in the spec. Encrypt highly sensitive fields, or keep them out of the DB.
- Seed and fixture data is synthetic, never copied from client data.
