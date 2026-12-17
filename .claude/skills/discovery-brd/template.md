# <Product>: BRD draft (from <source type, e.g. discovery call YYYY-MM-DD>)

| | |
|---|---|
| **Status** | Draft — not confirmed with client |
| **Source** | `<path to source>` (<auto transcript / notes>, <duration>, <complete / ended early>) |
| **Owner** | <client product owner role> |
| **Last updated** | YYYY-MM-DD |
| **Purpose** | Pull out requirements, business rules and open questions so the full BRD and the next client session can be planned |

---

## 1. Product in one line

<Who it connects or serves, what they get, and the commercial model, in one or two sentences.>

## 2. Stakeholders (roles inferred)

| Person | Apparent role | What they care about |
|---|---|---|
| | | |

## 3. Scope as stated

<Apps or surfaces mentioned, plus any that are implied (mark them implied). Launch scale and geography as stated, with ambiguities linked to questions.>

**Persona prefixes:** `XX` = <persona>, `YY` = <persona>, …

## 4. Requirements by persona

Priorities: **M** must · **S** should · **C** could · **W** won't (this phase). All of them are *proposed* until the client confirms.

### 4.1 <Persona>

| ID | Requirement | Pri | Notes |
|---|---|---|---|
| XX-01 | | M | |

<!-- repeat per persona -->

## 5. Business rules to define

Each one needs an owner and a decision before the full BRD.

| ID | Rule | Tension heard | Owner (role) | Linked Q |
|---|---|---|---|---|
| BR-01 | | | | Q-NNN |

## 6. Non-functional requirements (early view)

| ID | Area | Requirement | Driver (from the source) |
|---|---|---|---|
| NFR-01 | | | |

## 7. Open questions

| Q | Question | Why it matters | Owner (role) |
|---|---|---|---|
| Q-NNN | | | |

## 8. Transcript corrections assumed

| Transcript says | Read as |
|---|---|
| | |

## 9. Next steps (FDE)

1. Send a recap with the §7 questions (`/client-update recap`) and book a follow-up.
2. Ask for the client's existing artefacts: <sheets, process docs, data exports, pilot results>.
3. Run decision workshops for the BRs that block the data model.
4. Map the end-to-end daily or transaction timeline and the points where exceptions enter it.
5. Propose MVP phasing.
6. Write the full BRD, then run `/ba-phase-review`.
7. Agree success metrics.

## 10. Key risks

- **<Risk>**: <why, and what it would cause>.
