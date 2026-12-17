---
name: adr
description: Record an architecture decision (ADR-NNNN) in a lightweight MADR format, with context, options considered and their pros and cons, the decision, consequences and status, add it to the ADR index, and log it in the decisions log. Use for /adr, or when the user makes or asks to record a technical choice (library, AWS service, IaC tool, data-model pattern, integration approach, auth method).
argument-hint: <decision title> [REQ-NNN]
---

# Architecture decision record

Create `docs/adr/NNNN-<slug>.md` from `template.md` in this folder.

## Steps

1. **Id**: the highest `NNNN` in `docs/adr/` + 1. Start at `0001`; ADR-0001 is usually "IaC tool and AWS account/environment layout".
2. **Gather the context**: the REQ or spec that triggered it (if any), the constraints from the rules in `.claude/rules/`, any existing ADRs it relates to or replaces, and what the user has said.
3. **Options**: list **at least 2 real options** (including "do nothing / keep current" where that applies). For each, give pros, cons, cost and effort, and risk. Be concrete for this stack (React, Node/TS, PostgreSQL, AWS, Docker).
4. **The decision**:
   - If the user has decided, record it with status `Accepted`.
   - If not, recommend one with reasoning, and set the status to `Proposed`. **Do not mark it Accepted** without the user's confirmation.
5. **Consequences**: positive, negative, and follow-ups (new tasks, migrations, docs, REQs affected).
6. **Supersession**: if it replaces an earlier ADR, set that ADR's status to `Superseded by ADR-NNNN` (the only edit allowed on an old ADR).
7. **Update the indexes**:
   - Add a row to `docs/adr/README.md`: `ADR | Title | Status | Date | Related REQs`.
   - When the status is `Accepted`, append a `D-NNN` row to `docs/decisions-log.md` (decision, decided by role, date, source `ADR-NNNN`, affects).
   - Link the ADR from the triggering REQ or spec.
8. **Report** the path, the status, the decision in one line, and the follow-ups.
