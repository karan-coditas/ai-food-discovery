---
paths:
  - "**/*.test.*"
  - "**/*.spec.*"
  - "**/__tests__/**"
  - "e2e/**"
  - "**/test/**"
  - "**/tests/**"
---

# Testing

## Traceability
- **Every acceptance criterion has at least one test.** Put the id in the test name:
  `it('REQ-012/AC-3: rejects a pause that overlaps an existing pause', …)`.
- Business-rule tests name the rule too: `BR-04`.
- When a REQ has an AC that can't be automated (visual layout, a manual operational check), mark it `[manual]` in the REQ, with the check steps.

## Levels
| Level | Scope | Tools (default) | Data |
|---|---|---|---|
| Unit | Services, pure functions, hooks, components | Vitest/Jest, Testing Library | In-memory |
| Integration | API + **real Postgres** (docker compose service or Testcontainers) | Supertest + test DB | Migrated schema, synthetic seed |
| E2E | Critical user journeys across web and api | Playwright | Seeded environment |

- Don't mock the database in integration tests. Mock only **external** third-party services, at the HTTP boundary.
- Each test sets up its own data and doesn't depend on run order. Clean up between tests with transaction rollback or truncation.

## What to cover
- The happy path, plus at least one **negative or edge case** per AC: invalid input, limits reached, wrong state, permission denied, concurrent requests, timezone and date boundaries.
- Money: rounding, refunds, reversals, and totals that reconcile exactly.
- Idempotency: the same request twice gives one effect.

## Discipline
- Never weaken, skip or delete a test just to make it pass. If a test is wrong because the requirement changed, say so, point to the REQ or decision that changed it, and update the test deliberately.
- No `.only` committed. Every `.skip` has a reason comment with a `Q-NNN` or REQ id.
- Fixtures are synthetic, never real client data.
- Tests must be deterministic: control the clock, randomness and network.
