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
| HTTP client | Native `fetch`; no Axios |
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
| Local database | Docker Compose for PostgreSQL only |
| Theme | Dark only |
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
| UI language | English |
| README language | English |
| Overdue rule | Due date before today's calendar date and status is not DONE; computed, not stored |

## Dependency discipline
- Prefer native capabilities and small, well-maintained dependencies.
- Do not add Axios, a global component library, Redux, a date library, or an icon library without a concrete need.
- Use inline SVG or a minimal icon solution only if it materially improves UI consistency.
- Use a small custom Zod validation pipe in NestJS if that is simpler and more maintainable than an additional integration package.
- Do not store derived values such as `isOverdue` in the database.
- Zustand must not duplicate TanStack Query server data.
- Choose compatible stable package versions based on current official docs at implementation time; commit the pnpm lockfile.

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
