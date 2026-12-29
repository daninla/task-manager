---
name: backend-conventions
description: Use when creating or reviewing NestJS modules, controllers, services, repositories, Prisma access, validation, or REST endpoints.
---

# Backend conventions

- Use NestJS modules grouped by business capability (`projects`, `tasks`).
- Keep controllers thin: parse route/query/body input and call services.
- Put use-case and business rules in services.
- Encapsulate Prisma calls in repositories; do not inject Prisma directly into controllers.
- Use shared Zod schemas at the HTTP boundary. Prefer a small typed Zod pipe over unnecessary validation frameworks.
- Validate UUIDs, enums, required strings, optional descriptions, and real calendar dates.
- Return consistent safe error shapes and correct HTTP status codes.
- Use Prisma transactions only when multiple database operations must be atomic.
- Keep project deletion cascade behavior explicit and covered by tests.
- Keep dueDate as a date-only value. Test serialization and timezone boundaries.
- Avoid CQRS, DDD frameworks, event buses, microservices, and generic abstractions for this scope.
- Add unit tests for service rules and Supertest tests for API behavior.
