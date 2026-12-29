# Confirmed Technical and Product Decisions

These choices were discussed and confirmed. Do not reopen them unless a real compatibility or correctness issue requires a documented change.

| Area | Decision |
|---|---|
| Backend | NestJS + TypeScript |
| Database | PostgreSQL |
| ORM | Prisma |
| Frontend | React + TypeScript + Vite |
| Styling | Tailwind CSS with custom lightweight UI primitives |
| Server state | TanStack Query |
| HTTP client | Axios, wrapped in one typed API client |
| Validation | Zod; share schemas/types in `packages/shared` |
| Forms | React Hook Form + Zod resolver |
| Routing | React Router |
| Client/UI state | Zustand only for genuinely shared transient UI state |
| Monorepo | pnpm workspaces |
| Backend architecture | Modular monolith + lightweight layered architecture |
| Backend flow | Controller → Service → Repository → Prisma |
| Frontend organization | Feature-based architecture, without heavyweight FSD ceremony |
| Unit tests | Vitest |
| HTTP integration tests | Supertest |
| E2E | Playwright |
| Docker Compose | PostgreSQL and the API; the web app runs with Vite |
| Theme | Dark (default) and light |
| Visual direction | Linear-inspired, original implementation |
| Task presentation | Compact list view |
| Forms | Dedicated create/edit pages |
| Projects UI | Full CRUD |
| Task UI | Full CRUD, inline status update, status and priority filters |
| Project fields | `name` required, `description` optional |
| Task fields | title required; description optional; status default TODO; priority default MEDIUM; due date optional; project required |
| Project deletion | Cascade delete associated tasks; confirmation warning in UI |
| Authentication | Not required |
| Swagger | Not required |
| Search | Not required |
| Seed | Three projects and varied tasks; deterministic/idempotent |
| UI language | English and Ukrainian; the first visit follows the browser |
| README language | English |
| Overdue rule | Due date before today's calendar date and status is not DONE; computed, not stored |

## Dependency discipline
- Prefer native capabilities and small, well-maintained dependencies.
- Do not add a global component library, Redux, a date library, or an icon library without a concrete need.
- Use inline SVG or a minimal icon solution only if it materially improves UI consistency.
- Use a small custom Zod validation pipe in NestJS if that is simpler and more maintainable than an additional integration package.
- Do not store derived values such as `isOverdue` in the database.
- Zustand must not duplicate TanStack Query server data.
- Choose compatible stable package versions based on current official docs at implementation time; commit the pnpm lockfile.

## Implementation record (December 2026)

Version pins that differ from the newest release, and why:
- **Prisma 7.10.1** for the CLI, client and adapter. The `prisma` CLI is already published as 8.x while the latest stable `@prisma/client` is 7.x; mixing majors is unsupported.
- **TypeScript 6.0** because `typescript-eslint` does not support TypeScript 7 yet.
- **`react-router` only**: `react-router-dom` is no longer the primary package.

Choices left open by the specification:
- **Filtering is server-side** (`?status=&priority=`), backed by the `(projectId, status)` index, which also serves plain `projectId` lookups. The active filters live in the page URL.
- **Partial updates**: omitted fields stay unchanged, `null` (or blank text) clears optional fields, empty bodies and unknown fields are rejected with 400. A task cannot be moved between projects, so `projectId` in the body is rejected.
- **Validation**: a small custom Zod pipe. Unknown body fields and query parameters are rejected alike.
- **Exposure**: without authentication the API binds to `127.0.0.1` (in Docker, the port is published there) and parses only JSON bodies, so neither the network nor other websites can write to it.
- **Dependency overrides** in `pnpm-workspace.yaml` pull patched `effect` and `mysql2` into the Prisma CLI.
- **Project routes share a layout** (`ProjectLayout`) that resolves the project and handles loading, failure and unknown IDs once for all nested pages.
- **Forms are presentational**: they validate and report values, and pages decide which mutation to run. Edit pages send only changed fields.
- **Viewing and editing a task are separate pages.** The title opens a read-only page where only the status can change; the pencil opens the form. Both load the task through `TaskLoader` and always refetch it, and the form returns to the page it was opened from.
- **Layer boundaries** (`app → pages → features → entities → shared`) are checked by ESLint.
- **Typeface**: Geist, self-hosted through `@fontsource-variable/geist`. It is the only visual dependency, covers Cyrillic, and avoids requests to a font CDN.
- **Themes** replace the original dark-only scope. Each color token is a CSS `light-dark()` pair, so components have no theme-specific classes; `color-scheme` on `<html>` picks the side. A small script in `index.html` applies the saved theme before the first paint.
- **Translations** are typed objects in `shared/i18n` instead of an i18n library: two languages need no plural rules or lazy loading, and TypeScript rejects a dictionary with a missing entry. API error messages stay in English; the UI translates errors by HTTP status and validation code.
- **Preferences** (theme and language) live in a persisted Zustand store and are validated when read from `localStorage`.
- **Palette**: neutral layers with one iris accent. All colors are tokens in `app/styles.css`; text meets WCAG AA contrast on every surface.
- **API image** (`apps/backend/Dockerfile`) replaces the original PostgreSQL-only Compose setup, so that one command starts the project. It keeps the Prisma CLI and `tsx` because the container migrates and seeds an empty database on start. It is meant for local use; a production image would be split into stages.
- **Backend build**: plain `tsc` and `node --watch`; the Nest CLI added nothing needed here.
- **Zustand** is used only for toast notifications, which must outlive the page that triggered them, and for display preferences.
- **Single project lookups in the UI** come from the cached project list that the sidebar needs anyway.
- **Seed due dates** are relative to the day the seed runs, so the overdue examples stay overdue. IDs are fixed; re-running resets the examples and leaves other data alone.
- **Separate databases** for integration (`_test`) and E2E (`_e2e`) tests; both suites refuse to run against any other name.

## Assumptions to implement consistently
- Project `name` must be non-empty after trimming; set a sensible maximum length (e.g. 120).
- Task `title` must be non-empty after trimming; set a sensible maximum length (e.g. 200).
- Optional descriptions may be empty or null; normalize consistently.
- Use UUID primary keys.
- Due dates are date-only values (`YYYY-MM-DD`) at the API boundary and must not shift by timezone.
- Use server-side filtering by status/priority, or client-side filtering on the selected project's fetched tasks if the result set is intentionally small; document the choice.
- No pagination is necessary for this assessment unless implementation reveals a concrete need.
- A project can have zero tasks.
- No authentication means this is a single shared local/demo workspace, not a multi-tenant product.
