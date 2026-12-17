# ADR-0003: How the Customer, Cook and Rider apps are delivered

| | |
|---|---|
| **Status** | Proposed (open: needs client input) |
| **Date** | 2026-12-17 |
| **Deciders** | Founder, FDE lead |
| **Related** | BRD §2.2, §3.3 (Platforms row) · RD-04, RD-06, SY-21 · NFR-04, NFR-05, NFR-13, NFR-14 · Q-025 · ADR-0001 |

## Context
The BRD has four surfaces: Customer, Cook and Rider apps, plus the Ops/Finance console (web). Its POC vs Full table proposes *"Customer and Cook as a single cross-platform Android build or PWA, Rider on Android, Ops on web"* for the POC, and *"Customer on Android and iOS, Cook and Rider on Android, store distribution"* for Full. None of this is confirmed. The rider app must work **offline** in basements and dead zones and sync on reconnect (NFR-04, NFR-05). ADR-0001 provides React web only.

This choice drives the design system (touch targets, native patterns), the test tooling (Playwright covers web/PWA; native apps need Maestro or Detox) and the build plan. It must be decided before any Customer/Cook/Rider screen is built.

## Options considered

### Option 1: Responsive React PWA for Customer, Cook and Rider (one codebase with the console)
- **Pros:** One stack, one design system, one test tool (Playwright, incl. mobile viewports); instant updates; installable; service worker + IndexedDB for offline queues.
- **Cons:** iOS limits on background sync and push; no store presence; offline photo queues and battery/storage handling are harder; camera/GPS permissions are less reliable on low-end Android.
- **Cost / effort:** Lowest.
- **Risk:** Medium for the rider offline requirements.

### Option 2: React Native (Expo) for Customer, Cook and Rider; React web for the console
- **Pros:** Native offline storage, background tasks, camera/GPS, push; store distribution; shares TypeScript, zod schemas and API client with the web app.
- **Cons:** A second UI codebase and build pipeline (EAS); store review cycles; native E2E tooling (Maestro/Detox) on top of Playwright.
- **Cost / effort:** Medium–high.
- **Risk:** Low for offline; medium for schedule.

### Option 3: Hybrid: PWA for Customer and Cook in the POC, React Native for Rider only
- **Pros:** Native only where offline is critical; matches the BRD's POC row.
- **Cons:** Two app technologies from day one.
- **Cost / effort:** Medium.
- **Risk:** Medium.

## Decision
**Open.** Leaning towards **Option 3** for the POC, because only the rider flow has hard offline needs. But this depends on the device mix, iOS share, the need for store presence, the depth of offline required, and the timeline (Q-025, Q-014, Q-002). The design system is built mobile-first and platform-neutral until then.

## Consequences
- **Positive:** Not committing early avoids rework on the riskiest surface.
- **Negative / trade-offs:** Customer/Cook/Rider screens can be prototyped (HTML) but not built until this is decided.
- **Follow-ups:** Ask Q-025 in the next client session; then accept this ADR, update `CLAUDE.md` §1, add `apps/mobile` if Option 2 or 3 is chosen, and add the matching E2E tooling to `.claude/rules/testing.md`.
