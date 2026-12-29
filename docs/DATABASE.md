# Database Design

## Entities

### Project
- `id`: UUID primary key.
- `name`: required string, trimmed, max 120 characters.
- `description`: optional text.
- `createdAt`: timestamp.
- `updatedAt`: timestamp.

### Task
- `id`: UUID primary key.
- `title`: required string, trimmed, max 200 characters.
- `description`: optional text.
- `status`: enum `TODO | IN_PROGRESS | DONE`, default `TODO`.
- `priority`: enum `LOW | MEDIUM | HIGH`, default `MEDIUM`.
- `dueDate`: optional calendar date, timezone-safe.
- `projectId`: required UUID foreign key.
- `createdAt`: timestamp.
- `updatedAt`: timestamp.

## Relationship

One Project has many Tasks. Each Task belongs to exactly one Project.

Deleting a Project cascades to its Tasks (`onDelete: Cascade`). The frontend must ask for confirmation and explicitly warn that associated tasks are deleted too.

## Indexes

Add indexes that support actual access patterns:
- `Task.projectId`.
- Consider a composite index on `Task(projectId, status)` and/or `Task(projectId, priority)` if supported and justified.
Do not add speculative indexes.

## Date semantics

`dueDate` represents a calendar day, not a moment in time. API input/output uses `YYYY-MM-DD`. Ensure persistence and serialization do not shift the date for users in different timezones. Test boundary cases.

## Seed data

Seed three projects with varied tasks:
- Multiple statuses and priorities.
- Tasks with no due date.
- Future due dates.
- At least one overdue unfinished task.
- At least one completed task whose due date is in the past (must not show as overdue).

Seed must be deterministic/idempotent. Re-running it must not create duplicate projects/tasks. Document the seed command.
