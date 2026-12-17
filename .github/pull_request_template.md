<!-- Title: "REQ-NNN: <what changed>" (or "docs: …" / "chore(D-NNN): …") -->

## What and why

- **REQ:** REQ-NNN · **Task(s):** T-NNN · **Module:** M-NN
- <one-paragraph summary of the behaviour change>

## Traceability

| AC | TC | Test |
|---|---|---|
| REQ-NNN/AC-1 | TC-NNN | `path/to/file.test.ts` |

- Screens: SCR-NNN (UX review: `docs/06-design/ux-reviews/…`)
- Spec: `docs/04-specs/REQ-NNN-spec.md` (updated if the build differed)
- Review record: `docs/09-reviews/…` (`/review-task`)

## Definition of Done

- [ ] Every AC has a TC (incl. a negative case) and every automated TC has a test named `REQ-NNN/AC-N TC-NNN`
- [ ] `npm run lint`, `typecheck`, `test` and `test:e2e` pass
- [ ] Migrations reversible and tried both ways (if any)
- [ ] Spec matches what was built
- [ ] `/review-task` verdict is Pass (no High security finding)
- [ ] `docs/03-requirements/index.md`, test plan and task board updated
- [ ] New questions / decisions logged (`Q-NNN` / `D-NNN`)
- [ ] Client-visible change noted for the next `/client-update`
