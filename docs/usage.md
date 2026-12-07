# Usage

## Install

The skill package lives at `.skills/design-doc-to-plan/`. Copy that folder into a skills directory that your agent scans.

**MiniMax Code (workspace level)** — copy into the `.skills/` folder at the root of your workspace:

```bash
cp -r .skills/design-doc-to-plan /path/to/your/workspace/.skills/
```

MiniMax Code detects new skills in that directory and syncs them automatically.

**MiniMax Code (user level)** — copy into your user skills directory so it is available in every project:

```bash
cp -r .skills/design-doc-to-plan ~/.minimax/skills/
```

**Other agents that follow the `.claude/skills/` convention** — the `SKILL.md` layout is compatible:

```bash
cp -r .skills/design-doc-to-plan ~/.claude/skills/
```

## Trigger phrases

The skill activates when a design document is in play:

- "ทำตามเอกสารนี้" / "แปลงสเปกนี้เป็นงาน"
- "สรุปสเปกนี้" / "review design doc"
- "ออกแบบต่อจากเอกสารนี้" / "what should we build from this spec"

It stays out of the way for: writing a new design from scratch, implementing an already-planned task, or quoting a document.

## What you get back

| Block | Contains |
|---|---|
| Spec frame | 11 fields, each tagged `[stated]` / `[inferred]` / `[proposed]` / `[missing]` |
| Gaps & assumptions | Untestable criteria, contradictions with quotes, assumptions ranked by impact |
| Slices | Numbered table: outcome / depends on / how to verify |
| Scaffolded | Files created or changed, or "none" |

## Example

> "นี่คือสเปกระบบจองห้องประชุม ช่วยแปลงเป็นงานที่ลงมือทำได้"

You get the spec frame for the booking domain, the untested rules called out (double-booking races, timezone handling), a dependency-ordered slice list whose first slice is an end-to-end room search endpoint with a curl check, and a note that nothing was scaffolded until the race-handling assumption is confirmed.

## Validate

```bash
node scripts/validate-skill.mjs
```
