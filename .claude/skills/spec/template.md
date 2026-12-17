# Spec: REQ-NNN <title>

| | |
|---|---|
| **Status** | Draft / Provisional / Reviewed / Implemented |
| **Source** | `docs/03-requirements/REQ-NNN-<slug>.md` · module M-NN |
| **Related ADRs** | ADR-NNNN |
| **Last updated** | YYYY-MM-DD |

## 1. Summary
<What is being built, in 3–5 sentences, and the approach chosen.>

## 2. Data model

### Tables / columns

| Table | Column | Type | Constraints | Notes |
|---|---|---|---|---|
| | | | | |

**Indexes:** <…>

### Migration
- **Up:** <steps>
- **Down:** <steps>
- **Backfill / data migration:** <none / steps>

## 3. API contract

| Method | Path | Auth / role | Request schema | Response | Errors | Idempotent |
|---|---|---|---|---|---|---|
| | | | `XxxInput` | `XxxDto` | 400, 404, 409, 422 | Yes (key) / No |

<Example request and response JSON for the main endpoint.>

## 4. Business logic

| Service method | Enforces | Transaction | Concurrency handling |
|---|---|---|---|
| | BR-NN | Yes / No | row lock / conditional update / none |

## 5. UI

| Screen / component | States | Validation | Notes |
|---|---|---|---|
| | loading · empty · error · success | shared zod schema | |

## 6. Events, jobs, notifications

| Trigger | Type (event/job/notification) | Payload / message | Consumer / channel |
|---|---|---|---|
| | | | |

## 7. Edge cases and failure modes

| Case | Expected behaviour | Covered by |
|---|---|---|
| | | AC-n / test |

## 8. Security and privacy
- **Authorisation:** <who can do what; checked in the service>
- **Personal data touched:** <fields, masking in logs>
- **Audit:** <what gets recorded>

## 9. Observability
- **Logs:** <key events>
- **Metrics:** <counters and latencies>
- **Alerts:** <condition → who is notified>

## 10. Test plan

| AC | Level (unit / integration / e2e / manual) | Test name |
|---|---|---|
| AC-1 | | `REQ-NNN/AC-1: …` |

## 11. Rollout
- **Feature flag:** <name / none>
- **Order:** migration → deploy api → deploy web → enable flag
- **Rollback:** <steps>

## 12. Decisions needed / open questions
- `/adr`: <decision title>
- Q-NNN: <question>
