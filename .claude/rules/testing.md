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
  `it('REQ-012/AC-3 TC-041: rejects a pause that overlaps an existing pause', …)` (the TC id comes from the module test plan).
- Platform tests written under a waiver carry the decision id instead: `it('D-001: …')`.
- Business-rule tests name the rule too: `BR-04`.
- When a REQ has an AC that can't be automated (visual layout, a manual operational check), mark it `[manual]` in the REQ, with the check steps.

## Levels
| Level | Scope | Tools (default) | Data |
|---|---|---|---|
| Unit | Services, pure functions, hooks, components | Vitest/Jest, Testing Library | In-memory |
| Integration | API + **real Postgres** (docker compose service or the CI service), files named `*.int.test.ts` | Vitest + Fastify `app.inject()` | Migrated schema, synthetic seed |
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

## Playwright (UI and E2E)
- Specs live in `e2e/tests/<module-slug>/`, page objects in `e2e/pages/`, fixtures in `e2e/fixtures/`.
- Test titles carry the ids: `test('REQ-012/AC-3 TC-041: rider marks box returned', …)`. Journeys: `test.describe('J-03: daily delivery run', …)`.
- Tag with `@smoke` (runs on every PR) or `@regression` (nightly / pre-release) in the title.
- Selectors, in order: `getByRole` with an accessible name, then `getByTestId` (`data-testid="<scr>-<element>"`, defined by the screen prototype). Never CSS chains or XPath.
- No `waitForTimeout`. Use web-first assertions (`expect(locator).toBeVisible()`) and wait on network responses when needed.
- Seed data through an API or DB fixture per test; never depend on another test's data.
- Run headless everywhere except when debugging locally (`npx playwright test --headed` / `--ui`). Traces and screenshots on first retry; the HTML report is a CI artifact.
- Every new screen gets an axe check (`@axe-core/playwright`): no `serious` or `critical` violations.
- Visual snapshots (`toHaveScreenshot`) only for screens marked stable in `docs/06-design/index.md`; update baselines deliberately and say why in the commit.
- Projects: desktop Chromium and a mobile viewport (Pixel 7) at minimum; add WebKit when the mobile ADR is decided.
