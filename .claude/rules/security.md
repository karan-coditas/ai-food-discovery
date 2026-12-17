---
paths:
  - "apps/**"
  - "packages/**"
  - "infra/**"
  - "db/**"
  - ".github/workflows/**"
---

# Security (OWASP ASVS L2 baseline)

## Access control
- Every endpoint declares its auth and role(s) in the spec. Default deny.
- Check ownership in the **service layer** for every resource read or write by id (no IDOR): a customer only sees their subscriptions, a cook only their orders, a rider only today's assigned stops.
- Admin/ops actions that change money, state or another user's data write an **audit entry** (who, what, before, after, why).

## Input and output
- Validate all input with zod at the edge (body, params, query, headers, webhooks, queue messages). Reject unknown fields on writes.
- Parameterised SQL only. No string-built queries, no `eval`, no dynamic `require`.
- Encode output by context; never render untrusted HTML. Set security headers (CSP, HSTS, X-Content-Type-Options, frame-ancestors).
- File uploads: allowlist type and size, scan or re-encode images, store outside the web root (S3 with private ACL).

## Authentication and sessions
- The auth approach is an ADR. Prefer httpOnly, Secure, SameSite cookies; short-lived access tokens with rotation.
- OTP/login endpoints are rate limited and have lockout + generic error messages (no user enumeration).

## Money and integrity
- Payment, refund, wallet and payout endpoints are idempotent (key + unique constraint) and run in one transaction.
- Verify payment-gateway webhook **signatures** and timestamps before acting; process each event id once.
- Ledger rows are append-only; corrections are reversing entries.

## Personal data
- Personal data (names, phones, addresses, location, payment refs) is listed per table in the spec.
- Logs mask phones, emails, addresses, tokens and OTPs (pino `redact`). No personal data in URLs, analytics or error messages.
- Location data for riders is kept only as long as a requirement needs it (log the retention as a `Q-NNN` if unknown).

## Secrets and supply chain
- Secrets come from env (validated at boot) locally and AWS Secrets Manager / SSM in cloud. Never in code, images, compose files, fixtures or CI logs.
- Lockfile committed; `npm audit --omit=dev` has no High/Critical in production deps (or a dated, reasoned exception in the review record).
- Pin GitHub Actions to a major version at least, CI tokens least-privilege (`permissions:` per job).

## Review severities (used by `security-reviewer`)
| Severity | Meaning | Gate |
|---|---|---|
| High | Exploitable: authz bypass, injection, secret leak, money integrity | Blocks merge |
| Medium | Weakness needing a condition to exploit, missing rate limit, PII in logs | Fix before release |
| Low | Hardening, defence in depth | Track |
