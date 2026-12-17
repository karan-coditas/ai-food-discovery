---
paths:
  - "docs/06-design/**"
  - "apps/web/src/**"
---

# Design system and UX

## Tokens, not values
- Colours, spacing, radii, font sizes, shadows and motion come from `docs/06-design/tokens.css` (copied to `apps/web/src/styles/tokens.css`). No hard-coded hex values or pixel spacing in components or prototypes.
- A new token is a design-system change: update `design-system.md`, `tokens.css` and `components.html` together.

## Screens
- Every screen has an id (`SCR-NNN`) and lists the REQ/ACs it serves.
- Every data-driven screen shows **loading, empty, error and success** states. Prototypes show all four (toggle or stacked).
- Destructive or money-moving actions need a confirm step that names the amount or object.
- Show the outcome after every action (toast or inline), including on failure, in plain language.

## Test hooks
- Interactive elements and key regions carry `data-testid="<scr-id>-<element>"`, e.g. `data-testid="scr-007-skip-button"`. The prototype defines them; React keeps the same values; Playwright uses them.

## Accessibility (WCAG 2.2 AA)
- Semantic HTML first; every input has a visible label; focus is always visible; colour is never the only signal.
- Text contrast ≥ 4.5:1 (3:1 for large text and UI components). Touch targets ≥ 44×44 px on mobile surfaces.
- Works with keyboard only and with a screen reader; respects `prefers-reduced-motion`.

## Responsive
- Mobile-first. Breakpoints come from the tokens (`--bp-sm`, `--bp-md`, `--bp-lg`). Check every screen at 360, 768 and 1280 px wide.
- Field surfaces (riders, cooks) assume one hand, bright light and poor network: large targets, high contrast, offline/queued states visible.
- Console surfaces (ops, finance) favour density: tables with sort/filter, keyboard shortcuts, no hidden critical data.

## Copy
- Plain, short, active voice. Use the client's domain words (from the BRD glossary). Errors say what happened and what to do next.
