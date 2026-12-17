---
paths:
  - "infra/**"
  - "**/Dockerfile*"
  - "**/docker-compose*.yml"
  - "**/compose*.yml"
  - ".github/workflows/**"
---

# Infrastructure: AWS + Docker

## Infrastructure as code
- **Everything in IaC** (the tool is chosen in ADR-0001, e.g. CDK or Terraform). Never change anything by hand in the console. If an emergency change is made by hand, port it back to code the same day.
- One stack/config per environment: **dev, stage, prod**. No shared mutable resources between prod and non-prod.
- Tag every resource with at least `project`, `env`, `owner` and `cost-center`.
- Run a plan/diff and have a human review it before any apply to stage or prod. Claude never runs an apply or deploy against a shared environment unless the user explicitly asks for that specific action.

## Security
- **Least-privilege IAM.** No `*` actions or resources unless justified in a comment and an ADR.
- Secrets live in **AWS Secrets Manager or SSM Parameter Store**, never in images, the repo, compose files or CI logs. Locally, use `.env` files that are git-ignored, with a committed `.env.example`.
- The database sits in private subnets, is not publicly reachable, and is encrypted at rest. TLS is used in transit.
- S3 buckets: public access is blocked by default, with encryption and versioning for anything important.
- Enable CloudTrail and keep the log retention the client's compliance requires (log it as a `Q-NNN` if unknown).

## Docker
- **Multi-stage builds**: a build stage with dev dependencies, and a slim runtime stage with production dependencies only.
- Pin base images to a specific version tag (e.g. `node:22.x-alpine`), never `latest`.
- Run as a **non-root user**. Add a `HEALTHCHECK` for long-running services.
- Keep a `.dockerignore` that excludes `node_modules`, `.git`, `.env*`, tests and docs.
- One process per container. Config comes from env vars.

## docker compose
- For **local development and CI only**: Postgres, api, web, and local stand-ins (e.g. LocalStack, MailHog) when needed.
- Use named volumes for DB data, and healthchecks plus `depends_on: condition: service_healthy`.

## CI/CD
- Pipeline order: install → lint → typecheck → unit tests → integration tests (Postgres service) → build image → scan → deploy (by environment).
- Deploy to prod only from the main branch, after stage, with a manual approval gate.
- Migrations run as a separate, explicit step before the new app version takes traffic.
