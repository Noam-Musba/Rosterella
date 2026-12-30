# Architecture and product decisions

## Accepted
- Product name: Rosterella (2026-12-30).
- Public monorepo; MIT; pnpm workspaces.
- React, TypeScript, Vite, React Router, MUI Core, CSS Modules, i18next.
- React state by default; TanStack Query for server state.
- Node.js LTS, Fastify, REST/OpenAPI, Zod, PostgreSQL, Prisma, Better Auth pending compatibility check.
- Vitest, Playwright, GitHub Actions, Docker Compose, Codex.
- Product scope is civilian and non-operational administrative scheduling only.
- Commit messages and PR titles use Conventional Commits (`<type>: <imperative summary>`). This applies to new work; existing `main` history remains unchanged (2026-12-30).
- PR descriptions use short headings and concise summaries of scope, changed paths, and remaining review steps. GitHub shows checks separately. Use `Fixes #<issue>` only when the PR fully resolves the issue; otherwise use `Refs #<issue>` (2026-12-30).
- M0.0 pins the latest compatible stable toolchain checked on 2026-12-30: Node 26.15.1 LTS, pnpm 12.31.0, TypeScript 6.0.3, and current stable GitHub Actions release tags. TypeScript 7.1.2 is deferred because typescript-eslint 8.79.0 requires TypeScript <6.1.0; React 19.3.1 and other direct app dependencies were current at audit time.
- GitHub Actions use official moving major release tags (`checkout@v7`, `setup-node@v7`, `pnpm/action-setup@v6`) so compatible patch/minor releases are picked up automatically. Recheck CI after action tag updates; these refs are intentionally not immutable (2026-12-30).

## Open implementation checks
- Verify current compatible versions, especially Better Auth + Fastify + Prisma, before install.
- The public GitHub remote exists. The active main ruleset requires a formal approval and code-owner review; the owner clarified that a future review agent will approve or request changes, while the owner retains the merge decision and admin bypass. Verify the intended reviewer identity and required CI context before M0.0 completion.
- Domain and trademark status for Rosterella have not been verified.
- Cloud provider comparison is deferred until deployment is needed.
