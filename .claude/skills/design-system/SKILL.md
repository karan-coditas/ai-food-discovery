---
name: design-system
description: Plan and build the project's design system and app layout once per engagement - design-system.md (principles per surface, tokens, components, patterns, accessibility), tokens.css (CSS custom properties), layout.html (mobile app shell and desktop console shell) and components.html (component gallery with every state), as static HTML in docs/06-design that the React app and the Playwright tests reuse. Use for /design-system, or when asked for a design system, style guide, tokens, theme, layout.html or app shell.
argument-hint: [--update] [brand notes or path to brand assets]
---

# Design system + layout.html

Outputs in `docs/06-design/`:

| File | What |
|---|---|
| `design-system.md` | From `template.md`: principles, surfaces, tokens table, components, patterns, a11y, content rules |
| `tokens.css` | `:root` custom properties: colour, type, spacing, radius, elevation, motion, breakpoints, z-index |
| `layout.html` | The app shells, side by side: **mobile shell** (top bar, content, bottom nav, offline banner, toast region) and **console shell** (sidebar nav, header with search/user, content with page header + table area) |
| `components.html` | Gallery: buttons, inputs, selects, checkbox/radio/switch, date picker trigger, cards, list rows, tables, badges/status chips, tabs, modal/sheet, toast, banners, empty/error/loading states, skeletons |

Then copy `tokens.css` to `apps/web/src/styles/tokens.css` (if the web app exists) and update `docs/06-design/index.md`.

## Inputs
- `$ARGUMENTS`: optional brand notes or a path to client brand assets. `--update` evolves an existing system (keep token names stable; renames are breaking and need a note).
- Read: the BRD sections on personas, apps and NFRs (devices, offline, languages, accessibility), `.claude/rules/design-ux.md`, `.claude/rules/frontend-react.md`, the mobile ADR (ADR-0003) status, `docs/open-questions.md`.
- No client brand given? Use a neutral, accessible palette, mark it **proposed**, and log a question for brand assets (logo, colours, fonts). Never present a made-up brand as the client's.

## Steps

1. **Surfaces and principles.** List each surface and its context of use, e.g. customer app (phone, glanceable), cook app (kitchen, wet hands, one-handed, low literacy possible), rider app (outdoors, bright sun, poor network), ops/finance console (desktop, dense data). Write 3–5 principles that follow from those contexts. Cite BRD ids.
2. **Tokens** (`tokens.css`), named by role, not value:
   - colour: `--color-bg`, `--color-surface`, `--color-text`, `--color-text-muted`, `--color-primary`, `--color-on-primary`, `--color-border`, status `--color-success|warning|danger|info` (+ `-bg`), focus ring
   - type: font stacks (system first, plus a script-capable fallback when Indic languages are in scope), sizes `--font-size-xs…2xl`, line heights, weights
   - spacing scale `--space-1…8` (4 px base), radii, shadows, motion durations/easing (with a `prefers-reduced-motion` override), breakpoints `--bp-sm|md|lg`, z-index layers, touch target `--target-min: 44px`
   - check every text/background pair for WCAG AA contrast and record the ratios in `design-system.md`
3. **Components.** For each component: anatomy, variants, states (default, hover, focus-visible, active, disabled, loading, error), a11y notes, and the `data-testid` naming pattern. Build them in `components.html` using only tokens.
4. **Layout shells** (`layout.html`): semantic landmarks (`header`, `nav`, `main`, `aside`), skip link, responsive behaviour at 360 / 768 / 1280 px, an offline/queued-actions banner for field surfaces, and a toast live region (`aria-live="polite"`). Placeholder content only (synthetic).
5. **Patterns** in `design-system.md`: forms and validation, confirmations for money/destructive actions, lists and tables (sort, filter, paginate), empty/loading/error, notifications, date/time display (IST, `DD MMM YYYY`), currency (₹, paise in data, rupees in UI) — each as a rule plus the component(s) that implement it. Numbers or formats not confirmed by the client are marked **proposed**.
6. **Self-check** before finishing: open the HTML files with Playwright headless (`npx playwright screenshot` or the Playwright MCP) at 360 and 1280 px, run axe if the e2e package is installed, and fix any serious/critical issue. If neither is available, say so.
7. **Update** `docs/06-design/index.md` (Foundation table), log questions, and if the web app exists, copy `tokens.css` into `apps/web/src/styles/`.
8. **Report**: files written, surfaces and principles, token count, components, contrast results, open questions (brand, languages, devices), next step: `/module-layout M-NN`, then `/ux-review`.
