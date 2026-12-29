# Implementation Plan

Claude should refine this plan after inspecting the repository and current toolchain. Complete stages in order.

## Stage 0 — Repository and architecture
- [ ] Inspect repository, Git status, Node/pnpm versions, and existing code.
- [ ] Verify current official docs and compatible stable dependency versions.
- [ ] Confirm pnpm workspace layout and root scripts.
- [ ] Record any necessary deviations in DECISIONS.md.

## Stage 1 — Workspace foundation
- [ ] Configure pnpm workspaces and TypeScript strict settings.
- [ ] Create backend, frontend, and shared package.
- [ ] Configure lint/format/typecheck/build scripts.
- [ ] Add Docker Compose PostgreSQL and `.env.example`.
- [ ] Verify workspace scripts and database healthcheck.

## Stage 2 — Shared contracts
- [ ] Define shared task status and priority enums.
- [ ] Define Zod schemas for project/task create/update/filter.
- [ ] Export inferred types.
- [ ] Add schema tests for valid and invalid inputs.

## Stage 3 — Backend and database
- [ ] Define Prisma schema and date-safe dueDate representation.
- [ ] Generate and apply initial migration.
- [ ] Implement Prisma service/module.
- [ ] Implement ProjectsModule with controller/service/repository.
- [ ] Implement TasksModule with controller/service/repository.
- [ ] Implement Zod request validation and consistent errors.
- [ ] Implement project cascade deletion.
- [ ] Implement idempotent seed with three projects and varied tasks.
- [ ] Add unit and Supertest integration tests.

## Stage 4 — Frontend foundation
- [ ] Configure React, Vite, Tailwind, router, TanStack Query, and form resolver.
- [ ] Build dark Linear-inspired app shell and responsive sidebar.
- [ ] Create accessible shared UI primitives.
- [ ] Implement typed fetch API client and query key conventions.

## Stage 5 — Frontend features
- [ ] Projects list, create, edit, delete pages/flows.
- [ ] Project dashboard and task list.
- [ ] Task create/edit/delete pages/flows.
- [ ] Inline status update.
- [ ] Status and priority filters, including combined filters.
- [ ] Overdue indicator.
- [ ] Loading, empty, error, success, and confirmation states.
- [ ] Responsive and keyboard-accessible behavior.

## Stage 6 — Frontend tests and E2E
- [ ] Add Vitest tests for important components/hooks/utilities.
- [ ] Add Playwright critical user journeys.
- [ ] Avoid flaky timing-based tests.

## Stage 7 — Review and completion
- [ ] Run read-only architecture/code review.
- [ ] Fix high/critical findings.
- [ ] Run lint, format check, typecheck, unit/integration tests, builds.
- [ ] Run database migration and seed checks.
- [ ] Run Playwright where environment permits.
- [ ] Check secrets, debug statements, dead code, and untracked generated files.
- [ ] Write complete English README.
- [ ] Update PROGRESS.md with exact results and limitations.
