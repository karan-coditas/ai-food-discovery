---
name: review-task
description: Run the code review and security review gate for a task (T-NNN), branch or PR - the code-reviewer and security-reviewer agents review the diff in parallel against the stack rules, the spec, the REQ scope and OWASP ASVS L2, plus a traceability check that every AC has a TC and every owned TC has a passing, correctly named test - then write a review record with a Pass / Fix needed verdict. Use for /review-task, or when asked to review code, do a security review or check a task or PR before merge.
argument-hint: <T-NNN | branch | PR number> [--fix]
---

# Code + security review (stage 11 gate)

Write `docs/09-reviews/<YYYY-MM-DD>-<T-NNN|pr-NN>-review.md` from `template.md` in this folder and add a row to `docs/09-reviews/index.md`.

## Inputs
- `$ARGUMENTS`: a task id (review its branch against the default branch), a branch name, or a PR number (`gh pr diff <n>`). `--fix` applies the agreed fixes after the review, then re-runs it.
- Read: the task(s) and REQ(s) in scope (from the branch name, commit subjects or PR title), their specs, TCs, and the diff: `git diff <base>...HEAD`.

## Steps

1. **Collect the scope**: changed files, REQ/T ids, migrations, new dependencies (`git diff <base>...HEAD -- package-lock.json`), new endpoints, new screens.
2. **Run the gates** (and record the results): `npm run lint`, `npm run typecheck`, `npm run test`, plus `npm run test:e2e` if UI changed, and `npm audit --omit=dev --audit-level=high`.
3. **Delegate in parallel** (one message, two Agent calls), giving each the diff range, the REQ/spec/TC paths and the rule files — not your own opinion:
   - **`code-reviewer`**: correctness, layering, error envelope, validation, transactions, idempotency, concurrency, migrations (reversible, expand/contract), test quality, spec drift, scope creep beyond the REQ.
   - **`security-reviewer`**: `.claude/rules/security.md` + ASVS L2: authz/IDOR, injection, secrets, PII in logs, webhook verification, money integrity, headers, dependency risk.
4. **Traceability check** (do it yourself): for each REQ in scope, every AC → TC → test name found in the code (`grep -rn "REQ-NNN/AC-" apps e2e`) and passing. Flag a test that was weakened, skipped or deleted in this diff without a REQ/decision reason.
5. **Merge the findings**: de-duplicate, keep the agent that found each one, assign severity (**High** blocks merge, **Medium** fix before release, **Low** track) and a concrete fix.
6. **Verdict**: **Pass** (gates green, no High, traceability complete) or **Fix needed** (anything else). Optionally suggest the built-in `/code-review` or `/security-review` as a second opinion on large or risky diffs.
7. **Write the record**, update `docs/09-reviews/index.md`, set the task's Review column on the board (and status `Done` only when Pass *and* merged). Log questions.
8. With `--fix`: apply the High/Medium fixes the user agrees to, re-run steps 2–7, and keep both review records.
9. **Report**: verdict, gates, counts by severity, top findings with file:line, traceability gaps, the record path, and the next step (merge via PR by a human, then `/fde-next`).
