# Decisions log

Every agreed decision, whether business or technical. Architectural decisions also get an ADR. Entries are append-only: to change a decision, add a new entry that names the one it replaces.

| D | Decision | Decided by (role) | Date | Source (call / email / ADR) | Affects (REQ / BR / module) |
|---|---|---|---|---|---|
| D-001 | Waiver of golden rule 1 for the platform scaffold (monorepo, health/readiness endpoints, baseline migration, web shell, Playwright smoke, CI). No business behaviour; tests are named `D-001` instead of a REQ; commits use `chore(D-001): …` | FDE lead | 2026-12-17 | Plan approval, this session | Platform (no REQ) |
| D-002 | Adopt the repository layout and toolchain in ADR-0001 | FDE lead | 2026-12-17 | ADR-0001 | All modules |
