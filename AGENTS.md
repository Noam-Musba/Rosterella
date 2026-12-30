# Rosterella agent instructions

## Product boundary
- Read `docs/PRD.md`, `docs/ARCHITECTURE.md`, and `docs/ROADMAP.md` before changing product code.
- Work only on civilian and non-operational administrative scheduling. Do not design or implement military operational scheduling or workflows.
- Use synthetic data only. Never add user data, unit data, credentials, tokens, or production secrets to the repository or prompts.

## Engineering workflow
- Work on a scoped issue in an isolated branch/worktree. Do not edit `main` directly.
- Use Conventional Commits for every new commit and PR title: `<type>: <imperative summary>`. Start with a lowercase type such as `feat`, `fix`, `docs`, `style`, `refactor`, `test`, `ci`, `build`, or `chore`; use a single space after the colon. Keep the summary specific to the change. Do not rewrite existing `main` history.
- Keep PR descriptions short and easy to scan. Use a Summary heading and a Before merge heading only when needed. Group changed paths and state material assumptions or remaining review steps. Let GitHub's checks section show test results; do not repeat them in the description. Add `Fixes #<issue>` only when merging the PR fully resolves that issue; otherwise use `Refs #<issue>`. Keep changes focused.
- Run relevant lint, typecheck, tests, and build commands when they exist. Do not claim checks that were not run.
- Update the relevant project documents when an accepted product or architecture decision changes.
- Do not merge or deploy. The project owner decides whether to merge.

## Review
- A separate code-review agent reviews code changes.
- A separate security-review agent reviews changes involving authentication, authorization, tenant/workspace isolation, personal data, sessions/cookies, input validation, files, logs, dependencies, secrets, or deployment configuration.
- Report findings with severity, affected paths, concrete evidence, and a fix. Do not perform tests against external systems.
- AI review does not certify security or replace a professional assessment when risk warrants one.
