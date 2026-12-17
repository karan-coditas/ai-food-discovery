---
name: client-update
description: Draft client-facing communication (a meeting recap, a progress or status update, or a list of open questions for a decision) from the repo's decisions log, open questions, requirement statuses and git history, in plain client language, ready to paste into email or chat. Drafts only; never sends.
argument-hint: recap|status|questions [since YYYY-MM-DD] [source doc]
disable-model-invocation: true
---

# Client update (draft only)

Write `docs/client-comms/<YYYY-MM-DD>-<type>.md` using the matching section of `templates.md` in this folder. **Never send, post or email anything.** The user reviews the draft and sends it.

## Modes (`$ARGUMENTS`)
- `recap [source doc]`: after a client call. Covers what we heard, what we understood (key requirements and rules, in plain words), what we need from them (questions and artefacts), and the proposed next session. The source is usually the newest `docs/01-discovery/` doc.
- `status [since YYYY-MM-DD]`: a periodic progress update. Covers completed, in progress, next, decisions needed, and risks or blockers. The default since-date is the date of the last `status` file in `docs/client-comms/`, or 7 days ago.
- `questions`: only the open questions, grouped by stakeholder or topic, with the options and a recommendation where we have one, so the client can decide quickly.
- If no mode is given, ask which one.

## Data to gather
- `docs/open-questions.md`: Open items, with their owners.
- `docs/decisions-log.md`: decisions since the since-date.
- `docs/03-requirements/index.md`: status changes. Use `git log --since=<date> --pretty='%ad %s' --date=short` to find what moved, with the REQ ids from commit subjects.
- `docs/02-brd/modules/index.md`: the phase view, for status updates.
- For a recap: the discovery doc.

## Writing rules
- **Plain client language.** No file paths, no internal tool names, no jargon such as "idempotency" or "migration". Translate them into what they mean for the client.
- Lead with what matters to the reader. Keep it to one screen where you can. Use bullets.
- Questions are specific and answerable: give options (A/B/C) and our recommendation where we have one, and why the answer is needed (what it unblocks).
- Never overstate progress. "In progress" means code exists; "done" means it meets the Definition of Done.
- No internal-only content: no cost or margin talk, no criticism of people, no other clients.
- Address stakeholders by the names they use for themselves in the source docs. Don't guess titles.

## Finish
Show the draft inline (ready to copy), with a suggested subject line, and give the file path. Remind the user to review it before sending. Don't commit unless asked.
