# Deployment strategy

| | |
|---|---|
| **Status** | Draft (proposed) / Accepted |
| **Source** | NFR-… · ADR-0002 · ADR-0003 · Q-… |
| **Owner** | FDE · client tech owner |
| **Last updated** | YYYY-MM-DD |

## 1. Drivers

| Driver | Value / status | Source |
|---|---|---|
| Peak traffic shape | | NFR-… |
| Availability / RPO / RTO | `<TBD: Q-NNN>` | |
| Region / data residency | `<TBD: Q-NNN>` | |
| Budget ceiling | `<TBD: Q-NNN>` | |

## 2. Options compared

| Option | Fit | Monthly cost drivers | Ops effort | Release strategies | Risk |
|---|---|---|---|---|---|
| ECS Fargate + ALB | | | | rolling, blue/green | |
| App Runner | | | | rolling | |
| Lambda + API GW | | | | canary (aliases) | |

**Recommendation:** <one paragraph> → ADR-0002 (Proposed)

## 3. Environments

| Env | Trigger | Approval | Data | URL |
|---|---|---|---|---|
| dev | push to default branch | none | synthetic | |
| stage | release tag | FDE | synthetic, prod-like volume | |
| prod | promotion from stage | client tech owner | real | |

## 4. Release and rollback
- Strategy: …
- Migrations: separate step before traffic shift; expand → migrate → contract
- Feature flags: …
- Rollback: …

## 5. Pipeline

```mermaid
flowchart LR
  PR[PR: lint · typecheck · unit · integration · build · e2e · scan] --> M[merge]
  M --> B[build image once, tag sha, push ECR]
  B --> D[deploy dev + smoke]
  D --> S[deploy stage + smoke + regression]
  S --> A{prod approval}
  A --> P[migrate → deploy prod → smoke]
```

## 6. Secrets, config, observability
…

## 7. Open questions

| Q | Question | Owner |
|---|---|---|
