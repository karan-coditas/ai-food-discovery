---
name: story-map
description: Break one delivery module (M-NN) into a story map of epics, user activities and BA stories, check each story against INVEST, propose sizes and a release slice, then create the build-ready REQ-NNN drafts in bulk (one per story, with Given/When/Then ACs) and get an independent story review from the ba-reviewer agent. Use for /story-map, or when asked to write user stories, BA stories, a story map or a backlog for a module.
argument-hint: <M-NN> [--review-only]
---

# Module → story map → REQs

Output:
- `docs/02-brd/modules/M-NN-story-map.md` (from `template.md` in this folder)
- one `docs/03-requirements/REQ-NNN-<slug>.md` per story (from `../new-requirement/template.md`)
- rows in `docs/03-requirements/index.md` and in the module's "Requirements derived" table

**No code is written in this skill.**

## Inputs
- `$ARGUMENTS`: a module id. If none is given, list the modules in `docs/02-brd/modules/index.md` with how many REQs each already has, and ask.
- `--review-only`: skip creation; review the module's existing REQs and write only the review section.
- Gate check: the module file must exist (stage 3 done). If the BA review verdict was not **Ready**, say which accepted gaps (`D-NNN`) apply to this module.

## Steps

1. **Load context**: the module file, every BRD requirement and BR it owns (grep the ids in `docs/02-brd/` and `docs/01-discovery/`), related NFRs, `docs/open-questions.md`, `docs/decisions-log.md`, existing REQs for the module (`grep -l "M-NN" docs/03-requirements/*.md`).
2. **Map the user activities** (the backbone): for each persona that touches the module, the activities in time order (e.g. *Discover → Subscribe → Manage day → Pay → Get help*). Then the steps under each activity.
3. **Write stories** under each step: `As a <persona>, I want <capability>, so that <outcome>`.
   - One behaviour per story. Split by workflow step, business rule, data variation, happy vs exception path, or role. Never by technical layer.
   - Each story cites its source ids (`CU-03`, `BR-02` …). A story with no source is a **proposed** story and says so.
   - Include the exception stories the BRD's edge-case section implies (failed payment, missed cut-off, cook unavailable …).
4. **INVEST check** each story: Independent, Negotiable, Valuable, Estimable, Small, Testable. Record failures and split or merge until they pass, or flag them.
5. **Size** each story (proposed): S (≤1 day), M (2–3 days), L (4–5 days). XL must be split.
6. **Slice releases**: mark each story `P1` / `P2` / `P3` (from the module phase and MoSCoW). The P1 slice must be a walkable end-to-end flow, not a layer.
7. **Coverage check**: every in-scope requirement id of the module appears in ≥1 story. List orphans and fix them before continuing.
8. **Create the REQs** (skip with `--review-only`): for each story without a REQ, follow the `/new-requirement` rules (next free id, duplicate check, ACs with ≥1 negative, `<TBD: Q-NNN>` for unknown numbers, `[manual]` where needed, impact at area level). Status `Draft`. Batch them, then show a summary table rather than asking per story.
9. **Independent review**: hand the module file, the story map and the new REQ paths to the **`ba-reviewer`** agent (not your own conclusions). Paste its findings into the "Story review" section with a verdict:
   - **Ready**: no Blocker.
   - **Ready with gaps**: Majors with owners.
   - **Not ready**: a Blocker (an untestable AC, a missing core flow, a conflict with a BR).
10. **Update indexes**: `docs/03-requirements/index.md` rows, the module file's "Requirements derived" table, new questions in `docs/open-questions.md`.
11. **Ask for approval** of the ACs (all, or a list). Set approved REQs to `Approved` with the approver's role and date. Never mark them approved yourself.
12. **Report**: stories per activity, REQs created (ids), P1 slice, INVEST failures fixed, review verdict and top findings, open questions, and the next step: `/test-plan M-NN` and `/module-layout M-NN` (can run in parallel), then `/spec`.
