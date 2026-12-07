# [Sample] Room Booking System — Design Note

## Goal
Let employees book a meeting room from the office portal and let admins manage room inventory.

## Actors
- Employee: searches rooms, books, cancels own bookings.
- Admin: adds/edits rooms, closes rooms for maintenance.
- Guest: external attendee added to a booking, read-only.

## Entities
- Room: id, name, capacity, floor, amenities, status(open|maintenance).
- Booking: id, room_id, organizer_id, title, start_at, end_at, attendees.
- User: id, name, email, team, role(employee|admin).

## Interfaces
- GET /rooms?capacity=&floor=&start=&end= — availability search.
- POST /bookings — create; conflict with an existing booking in the same room and overlapping time must be rejected.
- DELETE /bookings/{id} — cancel; only the organizer may cancel.
- GET /bookings?user= — my bookings.

## UI surfaces
- Search page: filters on the left, results list, booking form in a drawer.
- Admin page: room table with inline edit, maintenance toggle.

## Constraints
- Response time under 300ms at p95 for room search.
- Single-tenant, one office, no SSO integration in v1.

## Acceptance criteria
- A user can search for a free room and book it.
- An admin can put a room into maintenance and it disappears from search.
- Overlapping bookings are rejected.

## Open questions
- Which timezone do bookings use? Office local time or UTC?
- What happens when two employees click "book" on the same slot simultaneously?
- Is there a maximum booking duration?
