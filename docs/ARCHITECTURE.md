# Architecture

## Repository layout

Use a pnpm workspace:

```text
.
├── apps/
│   ├── backend/
│   │   └── src/
│   │       ├── common/
│   │       ├── config/
│   │       ├── database/
│   │       ├── modules/
│   │       │   ├── projects/
│   │       │   │   ├── controllers/
│   │       │   │   ├── services/
│   │       │   │   ├── repositories/
│   │       │   │   └── projects.module.ts
│   │       │   └── tasks/
│   │       │       ├── controllers/
│   │       │       ├── services/
│   │       │       ├── repositories/
│   │       │       └── tasks.module.ts
│   │       ├── app.module.ts
│   │       └── main.ts
│   └── frontend/
│       └── src/
│           ├── app/
│           ├── pages/
│           ├── features/
│           ├── entities/
│           └── shared/
├── packages/
│   └── shared/
│       └── src/
├── docs/
├── .claude/
├── docker-compose.yml
├── pnpm-workspace.yaml
└── package.json
```

This is a guide, not a requirement to create empty folders. Organize around real modules and features.

## Backend: modular monolith + layers

- `ProjectsModule` and `TasksModule` own their respective use cases.
- Controllers parse HTTP concerns and delegate to services.
- Services implement application/business rules and coordinate repositories.
- Repositories encapsulate Prisma queries and persistence details.
- A shared Prisma service/module owns the Prisma client lifecycle.
- Common infrastructure contains validation, exception mapping, configuration, and reusable utilities.
- Avoid introducing DDD aggregates, CQRS, event buses, microservices, or generic repository abstractions for this small scope.

## Shared contracts

`packages/shared` contains:
- Zod request schemas for create/update/filter inputs.
- Shared enums/constants for task status and priority.
- Inferred TypeScript input types.
- Any small API response contracts that genuinely need to be shared.

Backend must validate requests at runtime. Frontend reuses schemas for form validation. Do not rely on TypeScript types alone for untrusted HTTP input.

## Frontend: feature-based

- `app/`: providers, router, global styles, application shell.
- `pages/`: route-level screens.
- `features/`: user actions such as create project, edit project, create task, edit task, delete task, update task status, and filter tasks.
- `entities/`: project/task domain display components and types where useful.
- `shared/`: reusable UI primitives, API client, hooks, utilities, and constants.

Keep dependencies flowing toward shared primitives and domain entities. Avoid unnecessary abstraction and avoid creating files solely to satisfy a pattern.

## State ownership

- TanStack Query owns remote/server state and cache lifecycle.
- Zustand is reserved for cross-route transient UI state only when needed (e.g. a shared sidebar state). Do not duplicate API data in Zustand.
- React local state owns local form/display state.
- URL route params identify the selected project and edit targets. Filter query parameters may be placed in the URL if that improves usability.

## API client

- Use Axios through one shared instance.
- Centralize base URL, JSON serialization, and error parsing.
- Return typed results based on shared contracts.
- Handle non-2xx responses explicitly.
- Configure TanStack Query defaults intentionally; invalidate/refetch the smallest relevant query keys after mutations.

## Database and dates

- PostgreSQL + Prisma.
- Use UUID IDs and explicit relation behavior.
- Use a date-only-safe representation for due dates. Verify Prisma's supported mapping and serialize `YYYY-MM-DD` without timezone shifts.
- Store creation/update timestamps as timestamps.
- Project deletion cascades to tasks.

## Error handling

- Validate input at the API boundary with Zod.
- Use appropriate HTTP status codes: 400 for invalid input, 404 for missing resources, 500 for unexpected failures.
- Keep error response shape consistent and safe; do not leak stack traces or secrets to clients.
- Frontend displays useful messages and supports retry where appropriate.

## Avoid overengineering

This is a small assessment application. Do not add authentication, authorization, CQRS, DDD frameworks, microservices, message brokers, caching infrastructure, Swagger, search, pagination, or deployment infrastructure unless a genuine requirement emerges.
