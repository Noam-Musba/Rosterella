# Testing strategy

Status: initial policy; application test suites have not been scaffolded.

- Use Vitest for unit and integration tests.
- Use Playwright for browser end-to-end tests.
- Test authorization on the server, including access-denied cases and isolation between workspaces.
- Test Hebrew/RTL, mobile layouts, draft-versus-published behavior, and conflict handling.
- Use synthetic data only.
- Before a civilian beta, run a focused security and privacy readiness review; record unresolved findings and their severity.
- Do not claim legal compliance from test results.
