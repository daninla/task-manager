# Implementation Plan

Claude should refine this plan after inspecting the repository and current toolchain. Complete stages in order.

## Stage 0 — Repository and architecture
- [x] Inspect repository, Git status, Node/pnpm versions, and existing code.
- [x] Verify compatible stable dependency versions against npm metadata and the official Prisma, NestJS, TanStack Query, React Router, Tailwind CSS and Zod docs.
- [x] Confirm pnpm workspace layout and root scripts.
- [x] Record any necessary deviations in DECISIONS.md.

## Stage 1 — Workspace foundation
- [x] Configure pnpm workspaces and TypeScript strict settings.
- [x] Create backend, frontend, and shared package.
- [x] Configure lint/format/typecheck/build scripts.
- [x] Add Docker Compose PostgreSQL and `.env.example`.
- [x] Verify workspace scripts and database healthcheck.

## Stage 2 — Shared contracts
- [x] Define shared task status and priority enums.
- [x] Define Zod schemas for project/task create/update/filter.
- [x] Export inferred types.
- [x] Add schema tests for valid and invalid inputs.

## Stage 3 — Backend and database
- [x] Define Prisma schema and date-safe dueDate representation.
- [x] Generate and apply initial migration.
- [x] Implement Prisma service/module.
- [x] Implement ProjectsModule with controller/service/repository.
- [x] Implement TasksModule with controller/service/repository.
- [x] Implement Zod request validation and consistent errors.
- [x] Implement project cascade deletion.
- [x] Implement idempotent seed with three projects and varied tasks.
- [x] Add unit and Supertest integration tests.

## Stage 4 — Frontend foundation
- [x] Configure React, Vite, Tailwind, router, TanStack Query, and form resolver.
- [x] Build dark Linear-inspired app shell and responsive sidebar.
- [x] Create accessible shared UI primitives.
- [x] Implement typed fetch API client and query key conventions.

## Stage 5 — Frontend features
- [x] Projects list, create, edit, delete pages/flows.
- [x] Project dashboard and task list.
- [x] Task create/edit/delete pages/flows.
- [x] Inline status update.
- [x] Status and priority filters, including combined filters.
- [x] Overdue indicator.
- [x] Loading, empty, error, success, and confirmation states.
- [x] Responsive and keyboard-accessible behavior.

## Stage 6 — Frontend tests and E2E
- [x] Add Vitest tests for important components/hooks/utilities.
- [x] Add Playwright critical user journeys.
- [x] Avoid flaky timing-based tests.

## Stage 7 — Review and completion
- [x] Run read-only architecture/code review.
- [x] Fix high/critical findings.
- [x] Run lint, format check, typecheck, unit/integration tests, builds.
- [x] Run database migration and seed checks.
- [x] Run Playwright where environment permits.
- [x] Check secrets, debug statements, dead code, and untracked generated files.
- [x] Write complete English README.
- [x] Update PROGRESS.md with exact results and limitations.
