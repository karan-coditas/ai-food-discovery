---
name: deploy-strategy
description: Plan the deployment strategy and CI/CD setup - compare AWS hosting options against the NFRs, propose ADRs for hosting, IaC, environments and release strategy (rolling, blue/green, canary), migrations, rollback, secrets and observability, write the deployment docs (strategy, environments, runbook, release checklist), and once the ADRs are Accepted generate the GitHub Actions CD workflow and the infra skeleton. Never applies or deploys anything itself. Use for /deploy-strategy, or when asked about deployment, environments, CI/CD pipelines, release or rollback plans.
argument-hint: [plan | generate | review]
---

# Deployment strategy + CI/CD

## Modes (`$ARGUMENTS`)
- `plan` (default): options, Proposed ADRs and the docs. No pipeline or infra code yet.
- `generate`: only when ADR-0002 (hosting/IaC) is **Accepted**. Generates `.github/workflows/cd.yml` (from `cd.yml.template`) and the `infra/` skeleton for the chosen tool.
- `review`: check the existing CI/CD and infra against `.claude/rules/infra-aws-docker.md` and `security.md`, and report gaps.

## Inputs
- Read: NFRs (scale, availability, latency, data residency, offline), integrations (payment gateway, maps, messaging), `docs/adr/` (ADR-0002 hosting, ADR-0003 mobile), `.github/workflows/`, `docker-compose.yml`, the Dockerfiles, `docs/open-questions.md` (budget, AWS account, region).
- Unknown budget, region, compliance or SLA → `Q-NNN`; never assume a number.

## Steps (plan)

1. **Requirements for hosting**: a table of the NFRs and constraints that drive the choice (traffic shape, e.g. lunch peak; RPO/RTO; region — data residency in India likely `ap-south-1`, to confirm; team ops skills; cost ceiling).
2. **Options**: compare at least ECS Fargate, App Runner and Lambda (+ API Gateway) for the API; S3 + CloudFront for the web app; RDS PostgreSQL (single-AZ vs Multi-AZ) for the DB; Terraform vs CDK for IaC. For each: fit to NFRs, cost drivers, ops effort, lock-in, blue/green support, migration story. Recommend one.
3. **Environments**: `dev` (auto-deploy from the default branch), `stage` (release candidates, prod-like data volume, synthetic data), `prod` (manual approval). Separate AWS accounts or at least separate VPCs; naming and tagging (`project`, `env`, `owner`, `cost-center`).
4. **Release strategy**: rolling (default for ECS) vs blue/green (CodeDeploy) vs canary; feature flags for risky changes; DB migrations as a separate step **before** traffic shifts, expand → migrate → contract; rollback = previous task definition + down migration only if safe (prefer forward fixes for data).
5. **Pipeline design**: CI on every PR (already in `.github/workflows/ci.yml`: lint, typecheck, unit, integration, build, Playwright, image build, scans). CD: build once, push image to ECR tagged with the git sha, deploy the same image dev → stage → prod; GitHub OIDC to assume an AWS role (no long-lived keys); environment protection rules for prod; smoke tests (`@smoke` Playwright) after each deploy.
6. **Secrets and config**: Secrets Manager / SSM per env, injected at runtime; `.env.example` lists every key.
7. **Observability**: structured logs to CloudWatch, metrics and alarms (5xx rate, p95 latency, DB CPU/connections, queue age), health/readiness checks wired to the load balancer, an on-call/escalation note (owner = client ops, to confirm).
8. **Write** (from `template.md`): `docs/08-deployment/strategy.md`, `environments.md`, `runbook.md` (deploy, rollback, migrate, rotate a secret, restore a DB snapshot), `release-checklist.md`.
9. **ADRs**: create or update ADR-0002 (hosting + IaC) and, if needed, separate ADRs for release strategy and secrets, with status **Proposed** (use the `/adr` rules). Do not mark them Accepted without the user's confirmation.
10. **Report**: recommendation in one paragraph, ADRs proposed, open questions (budget, account, region, SLA), and the next step: accept the ADRs, then `/deploy-strategy generate`.

## Steps (generate)
1. Confirm ADR-0002 is Accepted; read its decision.
2. Create `.github/workflows/cd.yml` from `.github/workflows/cd.yml.template`, filled for the chosen services; keep prod behind a `production` environment with required reviewers.
3. Scaffold `infra/` for the chosen tool: modules for network, database, compute, web hosting, secrets, IAM (OIDC role with least privilege), per-env configs (`infra/envs/dev|stage|prod`). Run only `fmt`/`validate`/`synth`/`plan` commands locally; **never `apply` or `deploy`** (golden rule 8).
4. Update `docs/08-deployment/*` and CLAUDE.md §1/§2 with the real commands.
5. Report what was generated and the manual steps a human must do (create the AWS accounts/OIDC trust, set GitHub environments and secrets, first apply).
