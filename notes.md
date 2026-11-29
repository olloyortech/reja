## 2. Git Setup & `.gitignore`
* `git init` — Start a new Git repository in your folder.
* `git branch -M main` — Rename default branch from `master` to `main`.
* `node_modules/` — Add this to `.gitignore` and **save (`Cmd + S`)** before `git add .` so third-party packages aren't tracked.
* `git reset` — Unstage files if you staged `node_modules` by mistake.



## Git & GitHub
* `git status` — Check which files changed.
* `git add .` — Stage all changed files.
* `git commit -m "What you changed"` — Save a snapshot locally.
`git push --force-with-lease`

* `git push` — Upload your commits to GitHub.
* `git pull` — Download new updates from GitHub.