# Git workflow

- Commit or push only when the user asks. The default is a task branch off `main` with a short kebab-case
  name for the change (`hero-redesign`). Commit to `main` only when the user says so ("to main", or "to the
  current branch" while on it): a push there deploys to production on Vercel.
- The owner edits and commits in the same working tree while agents run. Put `git branch --show-current`
  in the same command as every commit and push, and stop if it is not the branch you agreed on.
- Stage explicit paths. Use `git add -A` only when asked to commit everything, and then say which of the
  owner's own edits went in.
- One-line imperative English subject, a short body only when it helps. Unrelated changes go into separate
  commits when the files allow it.
- Push an explicit branch: `git push -u origin <branch>`. Open a pull request only when asked.
