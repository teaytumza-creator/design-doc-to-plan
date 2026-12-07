# Eval round 1 — producer vs baseline

**Date:** 2026-12-08
**Prompt:** "อ่านไฟล์ `examples/sample-design-doc.md` แล้วช่วยแปลงสเปกนี้เป็นงานที่ลงมือทำได้" (room booking spec)

Two runs, same workspace, same prompt:
- **Producer** — loaded `.skills/design-doc-to-plan/` (SKILL.md + both references) before answering.
- **Baseline** — no skill loaded; read the repo context (README, docs/usage.md, examples/sample-output.md) for format calibration.

## Dimensions

| Dimension | Producer (with skill) | Baseline | Verdict |
|---|---|---|---|
| Output contract met | 4 blocks, in the fixed order, ending with "Scaffolded: none" | 4 blocks in the same order, plus one extra ad-hoc section ("ช่องว่างที่พบเพิ่มเติม") | Producer tighter |
| Stated vs inferred separation | Every one of the 11 fields tagged `[stated]` / `[inferred]` / `[missing]`, with per-field notes on what the doc omits | Tagged too, but grouped the omissions into a separate list instead of tagging in place | Producer clearer |
| Contradictions | 5 conflicts, each with both quotes and a named assumption (guest storage, missing admin endpoints, no auth mechanism, cancel semantics, maintenance-room booking rule) | Same conflicts found, framed as a 13-row gap table | Both good; producer easier to act on |
| Slice verifiability | Each slice names a check another person can run (migration + insert test, curl + asserted response, ADR with no TBD) | Same level | Tie |
| Tangents | No tech stack invented; slices kept stack-agnostic | Proposed a full stack (TypeScript + Fastify + Postgres + React) that no document asked for | Producer better — a chosen stack becomes an unapproved decision |
| Unrequested work | Analysis and plan only, nothing scaffolded | Same | Tie |
| Regressions vs baseline | None found | — | No regression |

## What changed after this round

Two lines were added to `SKILL.md` based on the gaps the runs exposed:

1. Procedure step 5 — when open questions block the data model, slice 1 becomes a decision slice with a written ADR and an explicit check.
2. Procedure step 7 (new) — never introduce a technology stack the document never names.

## Verdict

The skill is not worse than baseline and is better on output-contract discipline and on avoiding unrequested decisions. Baseline was strong here partly because the repo's own docs (README, usage guide, sample output) describe the same method in prose — the skill's real job is to carry that method portably into any session and any project, which the baseline can only do by reading the repo docs first.

One round was enough: the second run of changes would only restate what the repo docs already say.
