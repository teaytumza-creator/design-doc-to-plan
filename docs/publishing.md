# Publishing this repo to GitHub

The repo is already a valid git repository with two commits on `main`. Only the credentials are missing.

## Recommended repository metadata

| Field | Value |
|---|---|
| Name | `design-doc-to-plan` |
| Description | A MiniMax Code / Claude Code skill that turns design documents into a spec frame, gap analysis, and ordered implementation slices. |
| Topics | `minimax-code`, `skill`, `claude-code`, `ai-agent`, `spec-driven-development`, `planning`, `documentation` |
| License | MIT (already in `LICENSE`) |
| Default branch | `main` (already set) |

## Before the first push: set your commit identity

The commits in this repo were authored by the agent. Replace them with your identity if you want correct attribution:

```bash
cd design-doc-to-plan
git config user.name "Your Name"
git config user.email "you@example.com"

# Optional: rewrite the existing two commits under your identity
git rebase --exec 'git commit --amend --no-edit --reset-author' -i HEAD~2
```

## Option A — Personal access token stored as a secret (recommended)

1. Create a token at https://github.com/settings/tokens with the `repo` scope (fine-grained tokens: repository access to one repo, plus `workflow` if you want the CI workflow to run).
2. Store it as a secret so it never lands in the chat or in shell history. In MiniMax Code, create a secret named `GITHUB_TOKEN`:

   ```bash
   mcode secret create --name=GITHUB_TOKEN --value="<paste-token-here>"
   ```

3. Create the remote repository and push:

   ```bash
   cd design-doc-to-plan

   # create the repo on GitHub (needs the token)
   curl -sS -X POST https://api.github.com/user/repos \
     -H "Authorization: Bearer ${GITHUB_TOKEN}" \
     -H "Accept: application/vnd.github+json" \
     -d '{"name":"design-doc-to-plan","description":"A MiniMax Code / Claude Code skill that turns design documents into a spec frame, gap analysis, and ordered implementation slices.","private":false,"topics":["minimax-code","skill","ai-agent","spec-driven-development"]}'

   # point the repo at it and push
   git remote add origin https://github.com/<your-username>/design-doc-to-plan.git
   git push -u origin main
   ```

## Option B — SSH key

```bash
ssh-keygen -t ed25519 -C "you@example.com" -f ~/.ssh/id_ed25519_github
cat ~/.ssh/id_ed25519_github.pub
```

Add the printed public key at https://github.com/settings/keys, then:

```bash
cd design-doc-to-plan
git remote add origin git@github.com:<your-username>/design-doc-to-plan.git
git push -u origin main
```

The remote repository itself must exist first — create it in the GitHub web UI (`New repository`, no README, no .gitignore, no license) or through the API call in Option A.

## Option C — push from your own machine

Nothing leaves this sandbox. Copy the folder to your computer and push there:

```bash
cd design-doc-to-plan
git remote add origin https://github.com/<your-username>/design-doc-to-plan.git
git push -u origin main
```

## After publishing

- Check the Actions tab: the `validate-skill` workflow runs `node scripts/validate-skill.mjs` on every push and pull request.
- Add a release tag so the skill can be pinned:

  ```bash
  git tag -a v0.1.0 -m "First release"
  git push origin v0.1.0
  ```

## Known limit when publishing through a GitHub App

Publishing through the connected GitHub App (MCP connector) works file by file via the Contents API, but GitHub refuses writes under `.github/workflows/` for app tokens that lack the `workflows` permission — the request returns `403 Resource not accessible by integration`.

Symptom and fix:
- `scripts/validate-skill.mjs` and every other file publish normally; only `.github/workflows/validate.yml` is rejected.
- Add the file once by hand at https://github.com/teaytumza-creator/design-doc-to-plan (drag and drop into `.github/workflows/`), or grant the GitHub App the **Workflows: write** permission and re-push it.
- `push_files` (the Git Data API) fails with the same 403 for this app, so a single multi-file commit is not available — the published history is one commit per file.

## Install from the published repo

```bash
git clone https://github.com/<your-username>/design-doc-to-plan.git
cp -r design-doc-to-plan/.skills/design-doc-to-plan /path/to/your/workspace/.skills/
```
