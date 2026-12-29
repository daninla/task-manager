# Task Manager

A small full-stack dashboard for managing projects and their tasks: project and task CRUD, inline status changes, status and priority filters, and overdue indicators.

**Stack:** NestJS · Prisma · PostgreSQL · React · Vite · Tailwind CSS · TanStack Query · React Hook Form · Zod · Vitest · Supertest · Playwright

## Prerequisites

- Node.js 24.15+ (or 22.22.2+)
- pnpm 11 or newer
- Docker with Docker Compose

## Quick start

With Docker running:

```bash
pnpm install
pnpm start
```

Open <http://localhost:5173>. `pnpm start` builds the API image, starts PostgreSQL and the API in Docker, applies migrations, adds example data to an empty database and runs the web app. No `.env` is needed. `Ctrl+C` stops the web app and `pnpm stop` stops the containers; the data is kept.

## Developing the API

Here only PostgreSQL runs in Docker, and the API restarts on every change. Run `pnpm stop` first if the API container is up, because both use port 3000.

```bash
cp .env.example .env
pnpm db:up       # start PostgreSQL and wait until it is healthy
pnpm db:deploy   # apply migrations
pnpm db:seed     # three example projects with tasks
pnpm dev
```

After the first time, `pnpm db:up` and `pnpm dev` are enough. The API runs on <http://localhost:3000/api>; the Vite dev server proxies `/api` to it.

### Environment

| Variable            | Purpose                                                   |
| ------------------- | --------------------------------------------------------- |
| `DATABASE_URL`      | Database for the API, migrations and seed                 |
| `API_PORT`          | API port (default `3000`)                                 |
| `API_HOST`          | Address the API listens on (default `127.0.0.1`)          |
| `TEST_DATABASE_URL` | Integration test database; the name must end with `_test` |
| `E2E_DATABASE_URL`  | E2E test database; the name must end with `_e2e`          |

The test databases are created automatically and **wiped by the tests**. If port 5432 is taken, change the published port in `docker-compose.yml` and in the three URLs.

## Commands

| Command                                              | What it does                                                                               |
| ---------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| `pnpm start` / `pnpm stop`                           | Database and API in Docker plus the web app / stop the containers                          |
| `pnpm dev`                                           | API and web app in watch mode                                                              |
| `pnpm build`                                         | Production builds (`node apps/backend/dist/main.js`, static files in `apps/frontend/dist`) |
| `pnpm lint` / `pnpm format:check` / `pnpm typecheck` | Static checks (`pnpm format` rewrites files)                                               |
| `pnpm test`                                          | Unit and component tests; no database needed                                               |
| `pnpm test:integration`                              | API tests (Supertest) against PostgreSQL                                                   |
| `pnpm test:e2e`                                      | Builds the apps and runs Playwright on ports 3100 and 4173                                 |
| `pnpm db:up` / `pnpm db:down`                        | Start / stop PostgreSQL (data is kept in a volume)                                         |
| `pnpm db:migrate`                                    | Create and apply a migration after changing `schema.prisma`                                |
| `pnpm db:deploy`                                     | Apply committed migrations                                                                 |
| `pnpm db:seed`                                       | Reset the example data; safe to run repeatedly                                             |

Before the first E2E run, install the browsers with `pnpm exec playwright install chromium firefox webkit`.

## Architecture

```text
apps/backend      NestJS modular monolith: Controller → Service → Repository → Prisma
apps/frontend     React app in layers: app → pages → features → entities → shared
packages/shared   Zod schemas, enums and API types used by both sides
e2e               Playwright tests
```

- **One contract.** The API validates every request with the schemas in `packages/shared`; the forms use the same ones.
- **Frontend layers.** Each layer imports only from the ones to its right; ESLint enforces it.
  - `app`: providers, routes, shell and the color and type tokens (`app/styles.css`).
  - `pages`: one component per route. They connect features to navigation.
  - `features`: what the user does: forms, filters, lists and mutations.
  - `entities`: projects and tasks: API calls, queries, and how they are displayed.
  - `shared`: UI primitives, the API client and `config/paths.ts`, which builds every in-app URL.
- **Languages and themes.** Texts are typed dictionaries in `shared/i18n`; to add a language, extend `LANGUAGES` and add a dictionary, and TypeScript lists what is missing. Theme colors are `light-dark()` tokens in `app/styles.css`.
- **State.** TanStack Query owns server data, the URL owns filters, and Zustand holds toast notifications and the saved theme and language.
- **Due dates are calendar days**, not moments: `YYYY-MM-DD` in the API, `DATE` in PostgreSQL, never converted between timezones. A task is overdue when its due date is before the user's current day and it is not done. This is computed, not stored.
- **Deleting a project** deletes its tasks through a database-level cascade.

Decisions and version pins are explained in [docs/DECISIONS.md](docs/DECISIONS.md).

### Web routes

| Route                                                                       | Page                              |
| --------------------------------------------------------------------------- | --------------------------------- |
| `/`                                                                         | First project, or the empty state |
| `/projects/new`, `/projects/:projectId/edit`                                | Project forms                     |
| `/projects/:projectId?status=&priority=`                                    | Project with its task list        |
| `/projects/:projectId/tasks/:taskId`                                        | Task details with status change   |
| `/projects/:projectId/tasks/new`, `/projects/:projectId/tasks/:taskId/edit` | Task forms                        |

## API

| Method | Endpoint                                           | Purpose                               | Success |
| ------ | -------------------------------------------------- | ------------------------------------- | ------- |
| GET    | `/api/projects`                                    | List projects                         | 200     |
| POST   | `/api/projects`                                    | Create a project                      | 201     |
| GET    | `/api/projects/:projectId`                         | Get a project                         | 200     |
| PATCH  | `/api/projects/:projectId`                         | Update a project                      | 200     |
| DELETE | `/api/projects/:projectId`                         | Delete a project and its tasks        | 204     |
| GET    | `/api/projects/:projectId/tasks?status=&priority=` | List tasks; both filters are optional | 200     |
| POST   | `/api/projects/:projectId/tasks`                   | Create a task                         | 201     |
| GET    | `/api/tasks/:taskId`                               | Get a task                            | 200     |
| PATCH  | `/api/tasks/:taskId`                               | Update a task                         | 200     |
| PATCH  | `/api/tasks/:taskId/status`                        | Change only the status                | 200     |
| DELETE | `/api/tasks/:taskId`                               | Delete a task                         | 204     |

| Field          | Rules                                   |
| -------------- | --------------------------------------- |
| Project `name` | Required, up to 120 characters          |
| Task `title`   | Required, up to 200 characters          |
| `description`  | Optional, up to 2000 characters         |
| `status`       | `TODO` (default), `IN_PROGRESS`, `DONE` |
| `priority`     | `LOW`, `MEDIUM` (default), `HIGH`       |
| `dueDate`      | Optional, `YYYY-MM-DD`, from 1900-01-01 |

Request bodies must be sent as `application/json`. Text is trimmed; unknown fields and query parameters are rejected. On update, omitted fields stay unchanged and `null` clears optional ones. A task cannot be moved to another project.

```bash
curl -X POST http://localhost:3000/api/projects/00000000-0000-4000-8000-000001000000/tasks \
  -H 'Content-Type: application/json' \
  -d '{"title": "Prepare wireframes", "priority": "HIGH", "dueDate": "2027-01-15"}'
```

Successful responses return the resource itself, without an envelope. Errors share one shape:

```json
{
  "statusCode": 400,
  "error": "Bad Request",
  "message": "Validation failed",
  "details": [{ "path": "title", "message": "Title is required" }]
}
```

`400` means invalid input or a malformed ID, `404` an unknown project, task or route, and `500` an unexpected failure (logged on the server, never detailed in the response).

## Scope

There is no authentication: this is a single shared workspace intended for local use. The API is therefore reachable from this machine only (in Docker, its port is published on `127.0.0.1`) and accepts only JSON bodies, which other websites cannot send to it.
