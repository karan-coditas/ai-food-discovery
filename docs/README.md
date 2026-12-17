# Project docs

The requirement lifecycle and ID scheme are described in the root `CLAUDE.md`. Each folder is written by one stage:

| Folder / file | Holds | Created by |
|---|---|---|
| `00-client-inputs/` | Raw client material: transcripts, emails, sheets. **Read-only.** | Humans |
| `01-discovery/` | Requirement drafts from calls and notes | `/discovery-brd` |
| `02-brd/` | BRD; `reviews/` BA reviews; `modules/` module split | `/ba-phase-review`, `/brd-module-splitter` |
| `03-requirements/` | `REQ-NNN-*.md` + `index.md` (traceability) | `/new-requirement` |
| `04-specs/` | `REQ-NNN-spec.md` | `/spec` |
| `adr/` | `NNNN-*.md` + `README.md` index | `/adr` |
| `client-comms/` | Draft recaps, status updates and question lists | `/client-update` |
| `open-questions.md` | All open questions `Q-NNN` | All skills |
| `decisions-log.md` | All decisions `D-NNN` | All skills |
