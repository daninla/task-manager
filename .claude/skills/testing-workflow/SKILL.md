---
name: testing-workflow
description: Use when adding tests, debugging failing checks, or performing final verification for this full-stack application.
---

# Testing workflow

## Backend
- Vitest for focused unit tests where compatible with NestJS setup.
- Supertest for HTTP integration tests against the Nest application.
- Cover validation, not-found behavior, project/task CRUD, filters, status changes, and cascade deletion.
- Use isolated test data and clean up deterministically.

## Frontend
- Vitest for utilities, hooks, and important components.
- Test visible behavior and user interactions rather than implementation details.
- Cover form validation, filters, status updates, empty/error states where practical.

## E2E
- Playwright for the critical happy path:
  1. Load dashboard.
  2. Create a project.
  3. Create a task.
  4. Change its status.
  5. Filter by status/priority.
  6. Edit and delete task.
  7. Delete project and verify confirmation/cascade behavior.
- Use locator assertions and auto-waiting; avoid arbitrary sleeps.
- Keep test data deterministic.

## Final verification
Run and record exact commands for lint/format, typecheck, unit/integration tests, migrations, seed, production builds, and E2E. Clearly label checks that could not run because of environment limitations.
