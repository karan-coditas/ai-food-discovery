# <Product> design system

| | |
|---|---|
| **Status** | Draft (proposed) / Reviewed / Approved |
| **Source** | BRD §personas/apps/NFRs · brand assets: <path or "none yet: Q-NNN"> |
| **Owner** | Product owner (client) · FDE |
| **Last updated** | YYYY-MM-DD |

## 1. Surfaces and context of use

| Surface | Users | Device / environment | Implications | Source |
|---|---|---|---|---|
| Customer app | | Phone, on the go | Glanceable, 2-tap daily actions | CU-… |

## 2. Principles
1. **<Principle>**: <one sentence, and the surface it comes from>.

## 3. Tokens

| Token | Value | Use | Contrast (on) |
|---|---|---|---|
| `--color-primary` | | Primary actions | 4.8:1 on `--color-bg` |

## 4. Typography and language
<Font stacks, scale, Indic-script support if in scope (Q-NNN), numerals, line length.>

## 5. Components

| Component | Variants | States | Test id pattern | Notes |
|---|---|---|---|---|
| Button | primary, secondary, danger, ghost | default, hover, focus, disabled, loading | `<scr>-<action>-button` | Loading keeps width; disabled while mutation in flight |

## 6. Layout shells
- **Mobile shell**: <top bar, bottom nav items per app, offline banner, toast region>
- **Console shell**: <sidebar groups, header, page header, content grid>
- Breakpoints and behaviour: <…>

## 7. Patterns

| Pattern | Rule | Components |
|---|---|---|
| Money confirmation | Show the amount and the effect before confirming | Modal, Button(danger) |
| Empty / loading / error | Every data screen shows all four states | EmptyState, Skeleton, ErrorBanner |

## 8. Accessibility checklist
- [ ] Contrast pairs recorded above meet AA
- [ ] Focus visible on every interactive element
- [ ] Touch targets ≥ 44 px on mobile shells
- [ ] Landmarks + skip link in both shells
- [ ] Reduced motion respected

## 9. Content and formats
<Voice, domain glossary, date/time (IST), currency, number formats. Unconfirmed items marked proposed.>

## 10. Open questions

| Q | Question | Owner |
|---|---|---|
