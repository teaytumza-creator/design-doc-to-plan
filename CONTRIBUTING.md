# Contributing

Thanks for improving this skill.

## Workflow

1. Edit the skill package under `.skills/design-doc-to-plan/`.
2. Validate locally:

   ```bash
   node scripts/validate-skill.mjs
   ```

3. Commit with a conventional message (`feat:`, `fix:`, `docs:`, `chore:`).
4. Open a pull request — CI runs the same validator.

## Rules for skill edits

- Keep `SKILL.md` under 500 lines. Bulk material belongs in `references/`.
- The frontmatter `description` decides when the skill triggers. If you change the capability, update it in the same commit.
- Write *why* in the procedure, not `ALWAYS`/`NEVER` rules — a rule without a reason stalls on reasonable edge cases.
- Tag inferred content as `[inferred]` and drafted content as `[proposed]`; the whole point of the skill is separating what the author wrote from what you inferred.
- Do not add `README.md`, `CHANGELOG.md`, `.env`, `install.sh`, or `.gitignore` inside the skill directory — those are repo-level files.
- Scripts must use Node.js built-ins only, no third-party dependencies.

## Testing a change

Run the skill against a real design document and check that:
- the four output blocks appear in order;
- every slice names a check someone else could run;
- no acceptance criterion is invented without being marked `[proposed]`.
