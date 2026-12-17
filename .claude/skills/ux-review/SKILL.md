---
name: ux-review
description: Run a UX and accessibility review of a module's screen prototypes (or the running app) - Nielsen heuristics, WCAG 2.2 AA with automated axe checks, responsive screenshots at 360/768/1280 px via headless Playwright, persona context (field vs console use), state coverage and copy - using the independent ux-reviewer agent, and write a verdict report with Blocker/Major/Minor findings. Use for /ux-review, or when asked for a UX review, usability or accessibility audit, or design QA.
argument-hint: <M-NN | SCR-NNN … | design-system | url>
---

# UX review

Write `docs/06-design/ux-reviews/<YYYY-MM-DD>-<scope>.md` from `template.md` in this folder and update `docs/06-design/index.md`. **This skill does not change the prototypes**; it offers to apply fixes as a separate step.

## Inputs
- `$ARGUMENTS`: a module id (all its screens), specific `SCR-NNN`s, `design-system` (tokens, `layout.html`, `components.html`), or a URL of the running app (local only, e.g. `http://localhost:5173`).
- Read: the screen files and module README, the REQs/ACs and TCs they serve, `design-system.md`, `.claude/rules/design-ux.md`, the personas section of the BRD.

## Steps

1. **Delegate to the `ux-reviewer` agent.** Give it: the list of HTML files (or the URL), the module README, the REQ/AC ids, the personas and their context of use, and the rules file. Do not give it your opinion of the screens.
2. The agent (or you, if the agent is unavailable) checks each screen:
   - **Automated**: axe (serious/critical = Blocker/Major), screenshots at 360, 768 and 1280 px saved to `docs/06-design/ux-reviews/screenshots/<date>/` (git-ignored), keyboard tab order, focus visibility.
   - **Heuristics** (Nielsen 10): visibility of status, match with the domain, control and undo, consistency with the design system, error prevention, recognition over recall, efficiency for frequent users, minimal design, error recovery copy, help.
   - **Persona fit**: field surfaces (one hand, sunlight, offline, large targets) vs console (density, scanning, keyboard).
   - **Coverage**: all four states present; every UI AC visible on a screen; testids present for every e2e-ui TC; money/destructive actions confirmed.
   - **Copy**: plain language, domain words, actionable errors.
3. **Severity**: **Blocker** (a user can't complete an AC, or a WCAG A/AA failure on a core flow), **Major** (likely error, confusion or rework), **Minor** (polish).
4. **Verdict**: **Pass** (no Blocker, Majors have owners), **Pass with fixes** (Majors to fix before build), **Fail** (any Blocker).
5. **Write the report**, update the Screens table (UX review column) and the UX reviews table in `docs/06-design/index.md`, and log new questions.
6. **Report**: verdict, counts by severity, top 5 findings with screen ids, where the screenshots are, and offer to apply the fixes (then re-run `/ux-review` on the changed screens).
