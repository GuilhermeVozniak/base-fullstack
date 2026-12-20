# base-fullstack Backend

A RESTful API built with **Elysia** framework on **Bun** runtime, featuring authentication via **Better Auth** and **PostgreSQL** database with **Drizzle ORM**.

## Tech Stack

- **Runtime**: [Bun](https://bun.sh/)
- **Framework**: [Elysia](https://elysiajs.com/)
- **Database**: PostgreSQL 17 with [Drizzle ORM](https://orm.drizzle.team/)
- **Authentication**: [Better Auth](https://www.better-auth.com/)
- **Validation**: [Zod](https://zod.dev/)
- **API Docs**: OpenAPI/Swagger via `@elysiajs/openapi`
- **Logging**: Structured JSON logging via [pino](https://github.com/pinojs/pino) + [@bogeychan/elysia-logger](https://github.com/bogeychan/elysia-logger)
- **Rate Limiting**: [elysia-rate-limit](https://github.com/rayriffy/elysia-rate-limit)
- **Linting/Formatting**: [Biome](https://biomejs.dev/)
- **Git Hooks**: [Lefthook](https://github.com/evilmartians/lefthook) + [commitlint](https://commitlint.js.org/)

## Quick Start

Run `docker compose up --build` from the repository root for the [full stack](../README.md#quick-start) or from `backend/` for the API and PostgreSQL only. Both apply migrations on startup and watch the backend source.

Server runs at `http://localhost:3333`. API docs at `http://localhost:3333/openapi`.

## Documentation

- **[Setup](docs/setup.md)** — Prerequisites, environment variables, scripts, git hooks
- **[Architecture](docs/architecture.md)** — Project structure, plugin chain, graceful shutdown, shared types
- **[Development](docs/development.md)** — Full feature workflow, module creation, testing patterns, type safety checklist
- **[Testing](docs/testing.md)** — Unit, integration, and repository tests
- **[Deployment](docs/deployment.md)** — Docker (dev/prod), CI/CD, API documentation
