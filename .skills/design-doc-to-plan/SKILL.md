---
name: design-doc-to-plan
description: |
  Turn a design document (PRD, spec, architecture doc, requirements note) into a structured spec frame, a gap analysis, and ordered implementation slices. Use this skill when the user points at a design/spec document and asks to "ทำตามเอกสารนี้", "แปลงสเปกเป็นงาน", "สรุปสเปกนี้", "review design doc", "ออกแบบต่อจากเอกสารนี้", or asks what to build from an existing spec. Do NOT use for drafting a brand-new design from scratch (use plan-mode), for implementing an already-planned task, or for quoting/summarizing a document's text.
---

# Design Doc to Plan

## Inputs to collect
- Source document path(s). A stale draft sitting next to the current one is the most common way to plan the wrong thing, so confirm which file is authoritative when more than one matches.
- Desired output: analysis in chat, plan files on disk, or implementation of the first slice.
- Target repo/codebase, when the plan must fit existing structure.
- The one constraint that decides slice order (deadline, "no backend yet", team size, must ship a demo).

Ask at most 3 questions, only for answers that change the plan. Everything else becomes a stated assumption so work keeps moving.

## Procedure
1. Read the document end to end before judging it. Requirements hide in tables and footnotes; sampling a doc usually misses the constraint that invalidates the plan.
2. Extract the spec frame using `references/spec-extraction-template.md`: goal, scope, non-goals, actors, entities/data model, interfaces, UI surfaces, constraints, acceptance criteria, open questions, risks.
3. Mark every field `[stated]` (written in the doc) or `[inferred]` (your reading of it). An inference presented as a requirement sends the team implementing something the author never asked for.
4. Find the gaps: acceptance criteria that cannot be tested, requirements that contradict each other, and states with no described behavior. Surface contradictions with both quotes instead of silently choosing a side — a silent pick locks an unvalidated assumption into the codebase.
5. Slice the work with `references/task-slicing-patterns.md`. Each slice is one reviewable, verifiable outcome with a stated check and its dependency listed. Keep slice 1 small enough to run end to end, so progress is observable rather than theoretical. When open questions block the data model, slice 1 is a decision slice: write the answers into a short ADR and make the check "no TBD remains and each decision names the test that will prove it".
6. Scaffold only what unblocks slice 1. Building the whole system up front burns context and produces rework when the spec is still moving.
7. Do not introduce a technology stack the document never names. Keep slices stack-agnostic unless the target repo already fixes one, because a stack you chose becomes a decision the author never approved.
8. Hand off in the fixed order below. When the user asked for files, write them to disk and say where.

## Output contract
Deliver four blocks, in this order, in one message:
1. **Spec frame** — the 11 fields, each tagged `[stated]` or `[inferred]`.
2. **Gaps & assumptions** — untestable criteria, contradictions (with quotes), and your assumptions ranked by impact.
3. **Slices** — numbered table: slice / outcome / depends on / how to verify.
4. **Scaffolded** — files created or changed, or "none".

Slices stay numbered and dependency-ordered. Verification is a concrete check someone else could run, not "works as expected".

## Failure handling
- Document unreadable, empty, or in a format you cannot parse: say so and ask for the text or a supported file. Guessing at a spec wastes more time than asking.
- No acceptance criteria present: draft them, label them `[proposed]`, and ask for confirmation before any implementation depends on them.
- Doc contradicts the existing code: report the conflict with file references before touching code, and offer the doc-first or code-first path.
- Doc is only a product vision with no buildable requirements: deliver a discovery outline (what to clarify, with whom) instead of invented tasks.

## Examples
Input: "นี่คือสเปกระบบจองห้องประชุม ช่วยแปลงเป็นงานที่ลงมือทำได้"
Output: Spec frame (booking domain, room/booking entities, role rules from the doc, three untested rules) → Gaps (no rule for double-booking races, timezone unspecified) → 6 numbered slices, slice 1 = room search endpoint with a curl check → Scaffolded: none yet, awaiting approval of the race-handling assumption.

Input: "review design doc นี้ให้หน่อย มีจุดไหนพลาดบ้าง"
Output: same four blocks, with gaps and contradictions carrying the weight and slices limited to one "resolve open questions" slice.
