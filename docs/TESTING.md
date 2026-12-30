# Testing strategy

Status: M0.0 starter suites exist for the Web shell and API server. Product behavior and browser end-to-end suites are still pending.

Run `pnpm lint`, `pnpm typecheck`, `pnpm test`, and `pnpm build` from the repository root. The dedicated `Tests` workflow runs `pnpm test` after a frozen install and reports a separate `Run tests` result. The general `CI` workflow runs lint, typecheck, build, and whitespace checks. `Run tests` must be added to the required status checks on `main` after its first PR run; until then, a failed test run does not block merging. The current tests verify the Hebrew civilian scope text and the Fastify server's response to an unknown route. These do not validate scheduling, access control, or production readiness.

- Use Vitest for unit and integration tests.
- Use Playwright for browser end-to-end tests.
- Test authorization on the server, including access-denied cases and isolation between workspaces.
- Test Hebrew/RTL, mobile layouts, draft-versus-published behavior, and conflict handling.
- Use synthetic data only.
- Before a civilian beta, run a focused security and privacy readiness review; record unresolved findings and their severity.
- Do not claim legal compliance from test results.
