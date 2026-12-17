---
name: e2e-ui
description: Automate UI and end-to-end tests with Playwright for a module (M-NN), journey (J-NN) or TC list - generate or update page objects and specs from the test plan's e2e-ui test cases and journeys using role and data-testid selectors, add axe accessibility checks, run them headless on desktop and mobile projects, triage failures (real vs flaky) with the e2e-runner agent, and update TC statuses. Use for /e2e-ui, or when asked for UI automation, headless tests, Playwright tests or E2E coverage.
argument-hint: <M-NN | J-NN | TC-NNN …> [--run-only]
---

# Playwright UI / E2E automation

Specs in `e2e/tests/<module-slug>/`, page objects in `e2e/pages/`, fixtures in `e2e/fixtures/`. Rules: `.claude/rules/testing.md` (Playwright section).

## Inputs
- `$ARGUMENTS`: a module, a journey, or specific TCs. `--run-only` skips generation and just runs and triages.
- Gate check: the screens being tested are built in `apps/web` (not just prototypes) and the API tasks they call are `Done` or `In review`. If not, list what is missing; optionally generate the specs as `test.fixme` with the missing task id.
- Read: the module test plan (TCs of level `e2e-ui`, journeys `J-NN`), the screen notes (testids), existing page objects and fixtures (reuse them), `e2e/playwright.config.ts`.

## Steps

1. **Page objects**: one per screen (`e2e/pages/scr-nnn-<slug>.page.ts`), exposing intent-level methods (`skipTomorrow()`, `expectCutOffError()`) built on `getByRole` / `getByTestId` with the screen's testids. Never CSS chains or XPath.
2. **Fixtures**: per-test synthetic data seeded through the API (or a DB helper in `e2e/fixtures/`), plus auth state per persona when auth exists. No shared mutable data between tests.
3. **Specs**: one `test()` per TC titled `REQ-NNN/AC-N TC-NNN: <behaviour> @smoke|@regression`; journeys as `test.describe('J-NN: <name>')` with `test.step()` per TC. Web-first assertions only; no `waitForTimeout`.
4. **Accessibility**: an axe check (`@axe-core/playwright`) per new screen; fail on `serious`/`critical`.
5. **Visual**: `toHaveScreenshot` only for screens marked *stable* in `docs/06-design/index.md`.
6. **Run headless**: `npm run test:e2e -- tests/<module-slug>` (both projects: desktop Chromium + mobile). Then hand the result to the **`e2e-runner`** agent to triage: real failure (app or test bug, with the trace path), flaky (passes on retry: find the race, don't add sleeps), or environment.
7. **Fix** test bugs; report app bugs against the task/REQ (don't change app code here unless the user asks — that is `/build-task`).
8. **Update**: TC statuses in the test plan (`Automated`), `docs/05-test-plans/index.md` counts, the requirements index tests column.
9. **Report**: specs and page objects written, pass/fail/flaky counts per project, app bugs found (with TC and trace), the HTML report path (`playwright-report/index.html`), and the next step: `/review-task`.
