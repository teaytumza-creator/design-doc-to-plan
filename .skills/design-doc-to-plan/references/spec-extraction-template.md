# Spec Extraction Template

Use this frame to read any design document into a comparable shape. Fill only what the document supports; leave a field empty rather than padding it.

## The 11 fields
1. **Goal** — the outcome the doc wants to exist, in one sentence.
2. **Scope** — what is included.
3. **Non-goals** — what is explicitly out of scope, or clearly implied to be out.
4. **Actors** — who uses the system, and what each may do.
5. **Entities / data model** — the objects, their fields, and relationships.
6. **Interfaces** — APIs, events, screens, file formats, CLI commands.
7. **UI surfaces** — screens and states, if any.
8. **Constraints** — performance, security, compliance, tech-stack limits, deadlines.
9. **Acceptance criteria** — how we know it is done; each must be testable.
10. **Open questions** — decisions the doc leaves open.
11. **Risks** — what could make this fail or be wrong.

## Tagging rules
- `[stated]` — the document says this. Quote the section heading or line when it matters.
- `[inferred]` — your reading. Keep it to one line and phrase it as a question if it changes the build.
- `[proposed]` — something you added (e.g. drafted acceptance criteria). Always marked for confirmation.
- `[missing]` — the field is absent. Absence in a doc is a finding; report it instead of skipping the field.

## Testability check for acceptance criteria
A criterion is testable when one observer can run it and get pass/fail without asking the author. Map each criterion to the check that proves it:

| Vague criterion | Testable form | Check |
|---|---|---|
| "ระบบต้องเร็ว" | "p95 ตอบสนอง < 300ms ที่ 100 concurrent" | load test script + threshold assertion |
| "ผู้ใช้ล็อกอินได้" | "login ด้วย email+password แล้วเข้าหน้า dashboard" | integration test: POST /login → 200 + session cookie |
| "ข้อมูลถูกต้อง" | "booking ห้ามทับเวลากัน" | unit test: two overlapping inserts → second rejected |

## Contradiction pattern
Quote both sides with their locations, state which one you would follow and why, and mark it as needing a decision. Do not resolve silently — the cost of a wrong silent resolution shows up later as rework in code.

## Common doc-type gaps
- **PRD**: no technical constraints, no error states, no data retention rules.
- **Architecture doc**: no user-facing acceptance criteria, no failure modes.
- **API design**: no versioning policy, no pagination, no error schema, no auth matrix.
- **Requirements note**: no non-goals, no priorities — everything reads as mandatory.
