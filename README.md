# design-doc-to-plan

> Published at https://github.com/teaytumza-creator/design-doc-to-plan

A MiniMax Code / Claude Code–compatible **skill** that turns a design document into an implementation plan you can actually build from.

> Input: a PRD, spec, architecture note, or requirements list.
> Output: a spec frame, a gap analysis, dependency-ordered implementation slices, and a note of what was scaffolded.

## Why

Design docs and code drift apart in a predictable way: the doc says what should exist, the code must decide how, and the space between the two is where weeks disappear. This skill makes that space explicit — separating what the author *wrote* from what the agent *inferred*, surfacing criteria nobody can test, and cutting the work into slices that each have a check someone else could run.

## What it produces

| Block | Contents |
|---|---|
| **Spec frame** | 11 fields (goal, scope, non-goals, actors, entities, interfaces, UI surfaces, constraints, acceptance criteria, open questions, risks), each tagged `[stated]` / `[inferred]` / `[proposed]` / `[missing]` |
| **Gaps & assumptions** | Untestable acceptance criteria, contradictions quoted from both sides, assumptions ranked by impact |
| **Slices** | Numbered table: outcome / depends on / how to verify |
| **Scaffolded** | Files created or changed, or "none" |

## Install

Copy the skill folder into a skills directory your agent scans:

```bash
# MiniMax Code — workspace level (auto-syncs)
cp -r .skills/design-doc-to-plan /path/to/your/workspace/.skills/

# MiniMax Code — user level
cp -r .skills/design-doc-to-plan ~/.minimax/skills/

# Claude Code–style layout
cp -r .skills/design-doc-to-plan ~/.claude/skills/
```

Full instructions and trigger phrases: [docs/usage.md](docs/usage.md).

## Example

> "นี่คือสเปกระบบจองห้องประชุม ช่วยแปลงเป็นงานที่ลงมือทำได้"

See [examples/sample-output.md](examples/sample-output.md) for the full four-block result, and [examples/sample-design-doc.md](examples/sample-design-doc.md) for the input.

## Repository layout

```
.skills/design-doc-to-plan/     # the skill itself (SKILL.md + references/)
├── SKILL.md
└── references/
    ├── spec-extraction-template.md
    └── task-slicing-patterns.md
scripts/validate-skill.mjs       # dependency-free validator (Node built-ins only)
docs/usage.md                    # install + trigger phrases
examples/                        # sample design doc and sample output
.github/workflows/               # CI runs the validator
```

The skill package stays lean on purpose: no README, no CHANGELOG, no `.env` inside `.skills/design-doc-to-plan/` — those belong to the repo. Bulk material lives in `references/` and is loaded only when needed.

## Validate

```bash
node scripts/validate-skill.mjs
```

Checks frontmatter (`name` kebab-case and matching the directory, `description` with What + When + Near misses), body size, required sections, that every `references/*.md` link resolves, and that no forbidden file sits inside the skill package. CI runs the same command on every push and pull request.

## Contributing

See [CONTRIBUTING.md](CONTRIBUTING.md). Short version: keep `SKILL.md` under 500 lines, update the frontmatter `description` whenever the capability changes, and write the *why* in the procedure rather than `ALWAYS`/`NEVER` rules.

## License

[MIT](LICENSE)
