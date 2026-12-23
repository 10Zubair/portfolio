# Contributing

`main` is the protected production branch. Only the repository owner can push to it directly; every other change goes through a pull request.

## Workflow

1. Start from the latest `main`:

   ```bash
   git switch main
   git pull origin main
   git switch -c feature/short-description
   ```

2. Commit your work and push the branch:

   ```bash
   git push -u origin feature/short-description
   ```

3. Open a pull request **targeting `main`** and fill in the template.
4. Wait for the required checks (`ci`, `branch-name`) to pass and for approval from the code owner.
5. If `main` moved on, update your branch before merging (the **Update branch** button, or `git pull --rebase origin main` and push).
6. PRs are squash-merged. The branch is deleted after merge.

## Branch naming

One task per branch, named `type/short-description` in lowercase:

| Prefix     | Use for                       |
| ---------- | ----------------------------- |
| `feature/` | New functionality             |
| `fix/`     | Bug fixes                     |
| `chore/`   | Tooling, dependencies, config |
| `hotfix/`  | Urgent fixes to production    |
| `docs/`    | Documentation only            |

Allowed characters after the prefix: `a-z`, `0-9`, `.`, `_`, `-`. PRs from branches that don't match fail the `branch-name` check.

## Checks run on every PR

```bash
npm run lint
npm run typecheck
npm run format:check
npm run build
```

Run them locally before pushing to avoid a failed CI run.
