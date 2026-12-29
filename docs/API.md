# REST API Contract

Use a consistent `/api` prefix. Exact response envelopes may be refined during implementation, but keep them consistent and document them in README.

## Projects

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/projects` | List projects |
| POST | `/api/projects` | Create project |
| GET | `/api/projects/:projectId` | Get project details |
| PATCH | `/api/projects/:projectId` | Update project |
| DELETE | `/api/projects/:projectId` | Delete project and cascade tasks |

Create/update body:
```json
{
  "name": "Website redesign",
  "description": "Refresh the marketing website"
}
```

## Tasks

| Method | Endpoint | Purpose |
|---|---|---|
| GET | `/api/projects/:projectId/tasks` | List tasks for a project; supports optional `status` and `priority` filters |
| POST | `/api/projects/:projectId/tasks` | Create a task in a project |
| GET | `/api/tasks/:taskId` | Get task details |
| PATCH | `/api/tasks/:taskId` | Update task fields |
| PATCH | `/api/tasks/:taskId/status` | Change task status |
| DELETE | `/api/tasks/:taskId` | Delete task |

Create/update body example:
```json
{
  "title": "Prepare wireframes",
  "description": "Create initial dashboard wireframes",
  "status": "TODO",
  "priority": "MEDIUM",
  "dueDate": "2027-01-15"
}
```

Status update body:
```json
{
  "status": "IN_PROGRESS"
}
```

## Validation and errors

- Reject malformed IDs and invalid payloads with a consistent 400 response.
- Return 404 for unknown project/task IDs.
- Reject invalid enum values.
- Trim required strings and reject empty values after trimming.
- Validate due date as a real calendar date in `YYYY-MM-DD` format.
- Ensure task creation cannot attach a task to a nonexistent project.
- Ensure task update behavior for project association is explicit; simplest is to keep task's project immutable after creation unless there is a strong reason to support moving tasks.
- Use appropriate 201/200/204 status codes consistently.

## API documentation
Do not add Swagger. Document endpoints, filters, request examples, and common errors in README.
