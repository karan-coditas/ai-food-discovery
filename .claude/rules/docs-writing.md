---
paths:
  - "docs/**"
---

# Writing project docs

## Header block
Every doc under `docs/` (except the raw files in `00-client-inputs/`) starts with a small table:

| | |
|---|---|
| **Status** | Draft / In review / Approved / Superseded / Withdrawn |
| **Source** | Where the content came from (file, call date, email, REQ/BR ids) |
| **Owner** | Who must approve it (role, not a guess at a person) |
| **Last updated** | YYYY-MM-DD |

## IDs and priorities
- Use the ID scheme in `CLAUDE.md` §3. Before creating an ID, find the highest one already used in the repo (`grep -rhoE 'REQ-[0-9]+' docs | sort -u`) and add 1.
- Never reuse or renumber an ID.
- Priorities use **MoSCoW**: **M** must, **S** should, **C** could, **W** won't (this phase).
- Requirements that Claude proposes say "proposed" in their Notes until the client confirms them.

## Requirements and acceptance criteria
- Each requirement is one testable statement of behaviour: no "and also" bundles.
- Acceptance criteria use **Given / When / Then** and are numbered `AC-1`, `AC-2`, ….
- Include at least one negative or edge-case AC (invalid input, limit reached, permission denied, failure of a dependency).
- Ban vague words unless they are quantified: *fast, simple, user-friendly, robust, scalable, etc., as needed, real-time, seamless*.

## Style
- Tables before prose. Short sentences. One idea per bullet.
- Dates are ISO (`2026-01-31`). Money gives its currency and unit. Times give their timezone.
- Link to other docs with relative paths, and mention IDs rather than restating content.
- In `docs/client-comms/`, write in **plain client language**: no internal jargon, no file paths. IDs only where the client already uses them.
