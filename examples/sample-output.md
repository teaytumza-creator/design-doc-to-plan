# [Sample output] Room Booking System

## 1. Spec frame
- **Goal** — employees book a meeting room from the portal; admins manage inventory. `[stated]`
- **Scope** — search, book, cancel, my-bookings, admin room management. `[stated]`
- **Non-goals** — SSO, multi-office. `[stated]`
- **Actors** — Employee, Admin, Guest. `[stated]`
- **Entities** — Room, Booking, User with the fields listed above. `[stated]`
- **Interfaces** — 4 REST endpoints. `[stated]`
- **UI surfaces** — Search page (filters/list/drawer), Admin page (table/toggle). `[stated]`
- **Constraints** — p95 < 300ms on room search; single office; no SSO in v1. `[stated]`
- **Acceptance criteria** — 3 stated. `[stated]`
- **Open questions** — timezone, concurrent booking, max duration. `[stated]`
- **Risks** — the two stated criteria are not testable as written. `[inferred]`

## 2. Gaps & assumptions
- "Overlapping bookings are rejected" — untestable: no rule for who wins the race. Assumption: reject with HTTP 409, decided by a DB-level constraint rather than an app check, because app-level checks lose the race. Needs confirmation.
- "A user can search for a free room and book it" — no definition of "free". Assumption: no overlapping booking for the same room. Needs confirmation.
- "Disappears from search" — search semantics unstated (paged? nearest floor first?). Assumption: same result shape, maintenance rooms filtered out. Low impact.
- Max booking duration unstated. Assumption: none in v1, one flagged risk.

## 3. Slices
| # | Outcome | Depends on | How to verify |
|---|---|---|---|
| 1 | GET /rooms returns available rooms for a time window | — | curl with start/end → 200, room list excludes booked rooms |
| 2 | POST /bookings creates a booking | 1 | integration test: POST → 200, row in DB |
| 3 | Overlapping booking rejected with 409 | 2 | unit test: two overlapping inserts, second gets 409 |
| 4 | DELETE /bookings/{id} cancels, organizer only | 2 | integration test: non-organizer gets 403 |
| 5 | Admin maintenance toggle removes room from search | 1 | integration test: toggle → room absent from search |
| 6 | GET /bookings?user= lists my bookings | 2 | curl → 200, only own bookings |
| 7 | Search page with filters + booking drawer | 1, 2, 5 | rendered page: filter by floor → list updates, book → confirmation |
| 8 | p95 < 300ms on room search under 100 concurrent | 1 | load test script + threshold assertion |

## 4. Scaffolded
None — awaiting confirmation on the 409 race-handling assumption before creating the schema, since that decision changes the uniqueness constraint.
