# Project docs

The delivery lifecycle, ID scheme and Definition of Done are in the root `CLAUDE.md`. Each folder is written by one stage:

| Folder / file | Holds | Created by |
|---|---|---|
| `00-client-inputs/` | Raw client material: transcripts, details docs, emails, sheets. **Read-only.** | Humans |
| `01-discovery/` | Requirement drafts from calls, notes and details docs | `/discovery-brd` |
| `02-brd/` | BRD; `reviews/` BA reviews; `modules/` module split + story maps | `/ba-phase-review`, `/brd-module-splitter`, `/story-map` |
| `03-requirements/` | `REQ-NNN-*.md` + `index.md` (traceability) | `/new-requirement`, `/story-map` |
| `04-specs/` | `REQ-NNN-spec.md` | `/spec` |
| `05-test-plans/` | `M-NN-test-plan.md` (TC-NNN, J-NN) + `index.md` (AC → TC coverage) | `/test-plan` |
| `06-design/` | `design-system.md`, `tokens.css`, `layout.html`, `components.html`, `modules/`, `ux-reviews/`, `index.md` | `/design-system`, `/module-layout`, `/ux-review` |
| `07-tasks/` | `M-NN-tasks.md` (T-NNN) + `index.md` (task board) | `/task-plan`, `/build-task` |
| `08-deployment/` | `strategy.md`, `environments.md`, `runbook.md`, `release-checklist.md` | `/deploy-strategy` |
| `09-reviews/` | `<date>-T-NNN-review.md` + `index.md` | `/review-task` |
| `adr/` | `NNNN-*.md` + `README.md` index | `/adr`, `/deploy-strategy` |
| `client-comms/` | Draft recaps, status updates and question lists | `/client-update` |
| `open-questions.md` | All open questions `Q-NNN` | All skills |
| `decisions-log.md` | All decisions `D-NNN` | All skills |

Open any `.html` file in `06-design/` directly in a browser; they only depend on `06-design/tokens.css`.
