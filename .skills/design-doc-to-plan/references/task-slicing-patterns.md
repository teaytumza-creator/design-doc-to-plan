# Task Slicing Patterns

A slice is one reviewable outcome with a check that proves it. Slicing is about ordering and verifiability, not about splitting by layer.

## Sizing rules
- Slice 1 runs end to end and is demonstrable on its own. If slice 1 is "create the database schema", the plan has no visible progress until slice 4.
- Each slice is independently verifiable. If you cannot name the check, the slice is a task, not a slice.
- Slices that can run in parallel share no uncommitted interface. If two slices need the same new interface, sequence them.
- Prefer 5-9 slices for a mid-sized feature. Below 5 it is usually a checklist; above 9 it is usually a project plan that needs its own plan.

## Verification vocabulary
Pick a check that matches the slice type:
- **Endpoint** — one curl or HTTP test with an asserted status and response field.
- **Unit test** — a named function with a stated input and expected output.
- **UI state** — a specific screen showing a specific state, verified in a rendered page.
- **Static check** — a linter, type check, or schema validation passing.
- **Manual script** — 3-5 steps another person can follow and get the same result.

## Patterns by doc type
- **Feature spec** — data model → core read path → core write path → error states → UI surface → edge cases.
- **API design** — endpoint contract → validation → error schema → auth → rate limit → client examples.
- **Architecture doc** — one spike per risky assumption → the real implementation behind the riskiest one → the rest.
- **PRD** — clarify and scope → clickable or CLI prototype of the core loop → backend → UI → measurement.

## Ordering heuristics
1. Slice whatever can invalidate the plan (the riskiest assumption) first.
2. Put the interface-defining slice before the slices that consume it.
3. Put the UI slice after the core path works, unless the UI is the deliverable.
4. Put the polish slice last, and name it as such so it does not get silently dropped.

## Slicing anti-patterns
- **Layer slices** (all models, then all services, then all UI): nothing demonstrable until the end, and each layer waits on the previous.
- **Tautological checks** ("the code works", "no errors"): not runnable by a third party.
- **Hidden dependencies**: slice 3 depends on a type slice 2 never declared.
- **Mega-slice**: one slice that touches 10 files is two or three slices wearing one label.
