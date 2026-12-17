---
name: fde-next
description: Show where the engagement or a module stands in the FDE delivery lifecycle and what to do next - reads the requirement, module, test-plan, design, task and review indexes, the open questions and decisions, checks each stage gate, and recommends the next skill to run with its arguments. Read-only. Use for /fde-next, or when asked what's next, where are we, project status, or which step comes next.
argument-hint: [M-NN | REQ-NNN]
---

# What's next?

**Read-only**: this skill writes nothing.

## Steps

1. **Read the indexes**: `docs/01-discovery/`, `docs/02-brd/` (BRD + `reviews/`), `docs/02-brd/modules/index.md`, `docs/03-requirements/index.md`, `docs/05-test-plans/index.md`, `docs/06-design/index.md`, `docs/04-specs/`, `docs/07-tasks/index.md`, `docs/09-reviews/index.md`, `docs/adr/README.md`, `docs/08-deployment/`, `docs/client-comms/`, `docs/open-questions.md`, `docs/decisions-log.md`, and `git status` / current branch.
2. **Check each gate** of `CLAUDE.md` §4 for the project (or for `$ARGUMENTS` if a module or REQ is given):

   | Stage | Done when |
   |---|---|
   | 1 Discovery | a draft in `01-discovery/` or a BRD exists, and a recap exists in `client-comms/` |
   | 2 BA review | a review in `02-brd/reviews/` with verdict Ready, or accepted gaps (`D-NNN`) |
   | 3 Modules | `modules/index.md` has modules and a clean coverage check |
   | 4 Stories → REQs | the module has REQs; all needed are `Approved` |
   | 5 Test plan | the module plan exists with zero coverage gaps |
   | 6 UX design | design system exists; module screens exist; latest UX review not Fail |
   | 7 Tech design | each Approved REQ has a spec; Proposed ADRs that block it are listed |
   | 8 Task plan | tasks exist; every TC owned |
   | 9–11 Build/E2E/Review | task board statuses; reviews Pass |
   | 12 Deploy | ADR-0002 Accepted; CD generated |

3. **Find blockers**: open questions that block the next gate (`Q-NNN` owned by the client), Proposed ADRs, Draft REQs awaiting approval, failing reviews, uncommitted work.
4. **Output** (in chat, short):
   - a stage table: stage · status (✔ / ◐ / ✖) · evidence (file or id)
   - **Next 1–3 actions**, each as a runnable command with arguments (e.g. `/ba-phase-review docs/02-brd/requirement-brd.md`), plus the human actions needed (send the recap, get ACs approved, accept ADR-0002)
   - the top blocking questions, by owner
