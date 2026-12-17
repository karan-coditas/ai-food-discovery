---
paths:
  - "apps/api/**"
  - "packages/**"
---

# Backend: Node.js + TypeScript

## Structure
- Layering: **route → handler/controller → service → repository**.
  - Routes and handlers deal with HTTP only.
  - Services hold the business rules.
  - Repositories hold SQL only.
- Business rules (the `BR-NN` items) live in services and carry a comment naming the rule id: `// BR-03: …`.
- Shared contracts (DTOs, zod schemas, enums) live in `packages/shared` and are imported by both the api and the web app.

## Validation and errors
- Validate **every** external input (body, params, query, headers, webhooks, queue messages) at the edge with zod. Never trust client-provided ids for authorisation.
- One error envelope for all endpoints, e.g. `{ "error": { "code": "SUBSCRIPTION_PAUSED", "message": "…", "details": {…} } }`.
- Use the right HTTP codes:

  | Code | When |
  |---|---|
  | 400 | Validation failed |
  | 401 / 403 | Not authenticated / not allowed |
  | 404 | Not found |
  | 409 | Conflict or wrong state |
  | 422 | Business rule violated |
  | 429 | Rate limited |
  | 5xx | Unexpected failure |

- Never leak stack traces or SQL errors to clients.

## Reliability
- **Idempotency keys** on create, payment, refund and other side-effecting endpoints that clients may retry.
- Multi-row changes that must succeed together run in **one DB transaction**.
- Calls to external services have timeouts, bounded retries with backoff, and clear failure handling.
- Background and scheduled jobs are idempotent and safe to re-run.

## Security
- Check **authorisation in the service layer**, not only in the route middleware.
- Configuration comes from env vars, validated with zod at boot. Fail fast when config is missing.
- No secrets in code, logs or error messages.

## Observability
- Structured JSON logs with a request/correlation id carried through the call chain.
- **No personal data in logs**: mask phone numbers, emails, addresses and tokens.
- A health endpoint (`/health`) and a readiness endpoint that checks DB connectivity.

## API conventions
- Plural nouns for resources, `kebab-case` paths, `camelCase` JSON.
- Pagination for list endpoints from the start (cursor-based for large or changing sets).
- Keep the API contract in the spec (`docs/04-specs/`) and update it in the same change.
