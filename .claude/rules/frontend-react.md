---
paths:
  - "apps/web/**"
---

# Frontend: React + TypeScript

## Code
- Function components and hooks only. TypeScript `strict`. No `any`; use `unknown` and narrow it instead.
- Keep components small and presentational. Put logic in hooks (`useXxx`), and API calls in a single API/client layer (`src/api/`).
- **Server state** goes through one data-fetching layer (e.g. TanStack Query) and is never copied into local or global UI state. **UI state** stays local unless it is truly shared.
- Request and response types, plus zod schemas, come from `packages/shared`. Never redeclare API types in the web app.
- Forms validate with the shared zod schema, so client and server rules match.

## UX states
- Every data-driven screen handles **loading, empty, error and success** states explicitly.
- Disable buttons while a mutation is in flight. Prevent double submit on payment-like or create actions.
- Show the user what happened after every action (toast or inline), including on failure.

## Accessibility
- Use semantic elements first (`button`, `label`, `nav`); ARIA only when semantics can't express it.
- Every input has a label. Everything works with the keyboard. Focus is visible. Colour contrast is at least WCAG AA.

## Security and config
- No secrets in the frontend. Anything in `VITE_*` env vars ships to the browser.
- Never use `dangerouslySetInnerHTML` with user or API content.
- Auth tokens are stored as the security ADR decides (prefer httpOnly cookies).

## Tests
- Component and hook tests with Testing Library, which test behaviour rather than implementation details.
- Test names include the `REQ-NNN/AC-N` they cover.
