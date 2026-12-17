# ADR-0002: Hosting, IaC tool and environments on AWS

| | |
|---|---|
| **Status** | Proposed |
| **Date** | 2026-12-17 |
| **Deciders** | FDE lead, client tech owner (to confirm) |
| **Related** | NFR-01, NFR-02, NFR-03, NFR-09, NFR-12 · Q-026 · ADR-0001 · `/deploy-strategy` |

## Context
CI is in place (ADR-0001), but nothing can be deployed until hosting, the IaC tool and the environment layout are chosen. Drivers from the BRD (all proposed values, not yet confirmed by the client):
- **Traffic shape:** a sharp daily window (06:00–14:00 IST) around cut-off, cooking and delivery; 2,000 meals/day at launch, designed for 20,000 (NFR-03).
- **Availability:** 99.9% in the critical window (NFR-01); API p95 < 300 ms at full scale (NFR-02).
- **Integrity and security:** append-only ledger and DB-level capacity (NFR-07, NFR-08); TLS, encryption at rest, secrets in a vault (NFR-09); audit retention (NFR-12).
- **Unknowns:** AWS account ownership, region and data residency, budget ceiling, RPO/RTO (Q-026).

## Options considered

### Option 1: ECS Fargate (api) + RDS PostgreSQL + S3/CloudFront (web), Terraform
- **Pros:** Runs the existing container image unchanged; rolling or blue/green (CodeDeploy) deploys; migrations as a one-off ECS task; fine control of VPC, private subnets and scaling; Terraform is widely known and cloud-portable.
- **Cons:** More moving parts (VPC, ALB, task definitions); the ALB and NAT have a fixed monthly cost.
- **Cost / effort:** Medium setup; predictable run cost.
- **Risk:** Low.

### Option 2: App Runner (api) + RDS + S3/CloudFront, CDK (TypeScript)
- **Pros:** Simplest container hosting; same language as the app for IaC.
- **Cons:** Fewer controls (VPC egress, deploy strategies limited to rolling); scaling and networking limits may bite at 20k meals/day; less common in client handovers.
- **Cost / effort:** Low setup.
- **Risk:** Medium (platform limits).

### Option 3: Lambda + API Gateway + RDS Proxy + S3/CloudFront, CDK or SAM
- **Pros:** Pay per request; scales to zero outside the window.
- **Cons:** Cold starts against the p95 target; connection management to Postgres (RDS Proxy needed); long-running jobs (cut-off, allocation, reconciliation) need Step Functions/SQS redesign; the Fastify app needs an adapter.
- **Cost / effort:** Medium–high refactor.
- **Risk:** Medium.

## Decision
**Proposed: Option 1** (ECS Fargate + RDS PostgreSQL + S3/CloudFront, Terraform). Three environments: `dev` (auto-deploy from the default branch), `stage` (FDE approval), `prod` (client approval), ideally in separate AWS accounts; GitHub OIDC for CI; Secrets Manager for secrets; region `ap-south-1` **to confirm** (Q-026).

Not Accepted until the client tech owner confirms the account, region, budget and RPO/RTO (Q-026). `/deploy-strategy plan` will refine this, with costs.

## Consequences
- **Positive:** The same image built in CI is promoted through every environment; blue/green available for the delivery window.
- **Negative / trade-offs:** Fixed baseline cost (ALB, NAT, Multi-AZ RDS in prod).
- **Follow-ups:** Once Accepted: `/deploy-strategy generate` (cd.yml from the template, `infra/` Terraform skeleton), the runbook, and a D-NNN in the decisions log.
