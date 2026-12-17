---
name: ba-phase-review
description: Review a BRD or discovery/requirements document as a senior business analyst before it moves to design and build. Checks completeness, testability, ambiguity, conflicting rules, NFR coverage, data and integrations, edge cases and question ownership, then gives a gate verdict (Ready / Ready with gaps / Not ready). Use for /ba-phase-review, or when asked to review, audit or quality-check a BRD or requirements doc.
argument-hint: <path to BRD or discovery doc>
---

# BA phase review

Run a structured quality review of a requirements document and decide whether it can move on to module split and build. **The source document is read-only.** This skill only writes a review report.

## Inputs
- `$ARGUMENTS`: the path to the doc. If none is given, take the newest file in `docs/02-brd/`, then in `docs/01-discovery/`, and confirm the choice with the user.

## Steps

1. Read the document in full, plus `docs/open-questions.md` and `docs/decisions-log.md`, so you can tell which gaps are already known or decided.
2. Work through **every** section of `checklist.md` in this folder. For each check, record Pass, Gap or N/A. Each Gap gets a finding:
   - **Severity**:
     - **Blocker**: can't design or build safely without it (an undecided rule that drives the data model, money or safety logic, or a missing core flow).
     - **Major**: will cause rework or a defect if left alone.
     - **Minor**: wording, consistency, nice to have.
   - **Location**: section heading or requirement id.
   - **Issue**: what is wrong or missing, specifically.
   - **Suggested fix**: proposed wording, a new requirement, or a question to ask the client.
3. *Optional independent pass*: for a large or high-stakes doc, also give the document path (and nothing else) to the `ba-reviewer` agent and merge its findings, marking which came from it.
4. Look for **cross-cutting problems**:
   - requirements that contradict each other or a business rule
   - a must-have that depends on a could-have
   - a persona with no way to do something another persona's requirement expects (e.g. "ops can override X", but X is never recorded)
   - numbers that don't add up
5. Check the **lifecycle and failure paths** of each core entity: create, change, cancel, fail, refund or reverse, audit. Listing missing paths is often the most valuable output.
6. Decide the **gate verdict**:
   - **Ready**: no Blockers, and at most a few Majors, each with an owner.
   - **Ready with gaps**: no Blockers in the scope of the first phase; the Blockers in later phases are listed, and accepting them needs a `D-NNN` in `decisions-log.md`.
   - **Not ready**: any Blocker in the scope of the first phase.
7. Write `docs/02-brd/reviews/<YYYY-MM-DD>-<source-slug>-review.md` in this structure:
   - Header table (Status: Draft, Source: reviewed doc + version/date, Reviewer: Claude (BA review), Last updated)
   - **Verdict**, with 2–4 sentences of reasoning
   - **Scorecard**: one row per checklist section, with counts of Pass / Gap / N/A
   - **Findings**: table `# | Severity | Location | Issue | Suggested fix`, sorted Blocker → Minor
   - **Missing flows and edge cases**: bullets
   - **Proposed new questions**: questions not already in `open-questions.md`
   - **What is good**: 2–5 bullets, so the team knows what to keep
8. Append the new questions to `docs/open-questions.md` with fresh `Q-NNN` ids, with this review as the source.
9. Report the verdict, the counts by severity, the top 5 findings, and the path written. Do not edit the source document. Offer to apply the fixes as a separate step if the user wants.
