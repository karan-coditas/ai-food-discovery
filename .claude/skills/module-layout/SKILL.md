---
name: module-layout
description: Plan the screens of one module (M-NN) - screen inventory with SCR-NNN ids traced to REQ/ACs, user-flow diagram, and one static HTML prototype per screen built on the design system's tokens.css and layout.html shells, each showing loading, empty, error and success states and exposing the data-testids that the React components and Playwright tests will reuse. Use for /module-layout, or when asked for module layouts, wireframes, screen designs, prototypes or user flows for a module.
argument-hint: <M-NN> [SCR-NNN …]
---

# Module layouts (screen prototypes)

Outputs:
- `docs/06-design/modules/M-NN-<slug>/README.md` (from `template.md`): inventory, flows, per-screen notes
- `docs/06-design/modules/M-NN-<slug>/SCR-NNN-<slug>.html`, one per screen
- rows in `docs/06-design/index.md` (Screens) and the **Screens** column of `docs/03-requirements/index.md`

## Inputs
- `$ARGUMENTS`: the module id, optionally a subset of screens to (re)build.
- Gate check: `docs/06-design/tokens.css` and `layout.html` must exist. If not, stop and suggest `/design-system`.
- Read: the module file, story map, REQs and ACs (Approved or Draft — Draft screens are marked provisional), the module test plan (TCs of level `e2e-ui` say what must be observable), `design-system.md`, `.claude/rules/design-ux.md`.

## Steps

1. **Screen inventory.** From the REQs' ACs, list the screens each persona needs. Next free `SCR-NNN` (project-wide). For each: name, surface (customer/cook/rider/console), purpose, REQ/ACs served, entry points, data shown, actions. Every UI AC must map to a screen; list unmapped ACs and resolve them.
2. **Flows.** A Mermaid `flowchart` per persona journey across the screens (including the error and exception branches from the ACs), in the README.
3. **Build each prototype** as a standalone HTML file:
   - `<link rel="stylesheet" href="../../tokens.css">` and the matching shell structure copied from `layout.html` (mobile or console). Tokens only; no hard-coded colours or spacing; tiny inline `<style>` for layout is allowed if it uses tokens.
   - Synthetic content in the client's domain words (e.g. "Test Cook 01", "₹ 2,400 / month").
   - **All four states**: a small state switcher at the top (`?state=loading|empty|error|success`, a few lines of vanilla JS) or the states stacked with headings. Field surfaces also show the offline/queued state.
   - `data-testid="scr-nnn-<element>"` on every interactive element and key region, matching the TCs' expectations.
   - Real semantics: labels, buttons, headings in order, landmarks.
   - A comment block at the top: SCR id, REQ/ACs, testids exposed.
4. **Per-screen notes** in the README: validation rules (from the shared zod schema in the spec, or `<TBD: Q-NNN>`), copy for errors and empty states, analytics events if any, open questions.
5. **Quick self-check**: open each file headless at 360 px and 1280 px (Playwright MCP or `npx playwright screenshot`), fix broken layout. The full review is `/ux-review`.
6. **Update** `docs/06-design/index.md` and the requirements index; log questions.
7. **Report**: screens created (ids, surface), unmapped ACs (should be none), flows, open questions, next step: `/ux-review M-NN`.
