# Architecture and product decisions

## Accepted
- Product name: Rosterella (2026-12-30).
- Public monorepo; MIT; pnpm workspaces.
- React, TypeScript, Vite, React Router, MUI Core, CSS Modules, i18next.
- React state by default; TanStack Query for server state.
- Node.js LTS, Fastify, REST/OpenAPI, Zod, PostgreSQL, Prisma, Better Auth pending compatibility check.
- Vitest, Playwright, GitHub Actions, Docker Compose, Codex.
- Product scope is civilian and non-operational administrative scheduling only.

## Open implementation checks
- Verify current compatible versions, especially Better Auth + Fastify + Prisma, before install.
- Create the GitHub remote and configure main-branch rules after GitHub authentication is available.
- Domain and trademark status for Rosterella have not been verified.
- Cloud provider comparison is deferred until deployment is needed.
