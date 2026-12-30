# Rosterella

Rosterella is a Hebrew-first web app for creating and managing fair, flexible civilian work schedules. It is a free side project at the start.

## Scope

Rosterella is for civilian and non-operational administrative scheduling. It is not intended for planning military operations or real unit activity. Use fictional data in development. Any permitted real-world organizational use must meet the relevant information-security requirements.

## Project status

Product discovery and initial architecture are documented in [`docs/`](docs/). The public [GitHub repository](https://github.com/Noam-Musba/Rosterella) exists. M0.0 foundation work is in progress; the local Web and API packages are only starter shells.

## Local setup

Prerequisites: Node.js 26.15.1 LTS and pnpm 12.31.0.

```sh
pnpm install --frozen-lockfile
pnpm lint
pnpm typecheck
pnpm test
pnpm build
```

For local development, run `pnpm --filter @rosterella/web dev` or build and run the API with `pnpm --filter @rosterella/api start`. The API currently has no product routes; the Web page is a static foundation placeholder. Do not enter real personal or organizational data.

## Documents

- [Product requirements](docs/PRD.md)
- [Architecture](docs/ARCHITECTURE.md)
- [Roadmap](docs/ROADMAP.md)
- [Agent instructions](AGENTS.md)
- [Security policy](SECURITY.md)
- [Testing strategy](docs/TESTING.md)
