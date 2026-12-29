# Product Specification — Task Management Dashboard

## Objective
Build a small full-stack task management application that lets users manage projects and their associated tasks. The application demonstrates sound code structure, database design, API implementation, validation, testing, and a polished user interface.

## Scope

### Projects
- Create, read, update, and delete projects.
- Project fields: `name` (required), `description` (optional).
- Show projects in a persistent sidebar/navigation area.
- Create and edit projects through dedicated pages.
- Confirm project deletion. Explain that all associated tasks will also be deleted.
- After deleting the currently selected project, navigate to a sensible remaining project or the empty dashboard state.

### Tasks
- Create, read, update, and delete tasks.
- Tasks belong to exactly one project.
- Fields:
  - `title` — required.
  - `description` — optional.
  - `status` — `TODO`, `IN_PROGRESS`, or `DONE`; default `TODO`.
  - `priority` — `LOW`, `MEDIUM`, or `HIGH`; default `MEDIUM`.
  - `dueDate` — optional calendar date.
  - `projectId` — required.
- View a task with its description and change its status on a dedicated page; editing opens only through the edit (pencil) action.
- Create/edit tasks through dedicated pages.
- Change status directly from the task list.
- Filter the selected project's tasks by status and priority.
- Display task title, status, priority, due date, and row actions.
- Show an overdue indicator when `dueDate` is before today's calendar date and status is not `DONE`.

### Dashboard and UX
- Dashboard shows the projects navigation and tasks for the selected project.
- Task presentation is a compact list, not Kanban.
- Linear-inspired visual direction with dark (default) and light themes.
- English and Ukrainian interface; English seed data.
- Responsive behavior for desktop, tablet, and mobile.
- Clear loading, empty, error, validation, success, and destructive-confirmation states.
- Project and task create/edit experiences use dedicated routes/pages, not modals.

### API and data
- REST API.
- PostgreSQL database with Prisma.
- Validate external input and return understandable errors.
- Deleting a project cascades to its tasks.
- Provide migrations and deterministic/idempotent seed data.

### Quality
- Automated tests for important functionality.
- README with setup/run instructions and concise API documentation.
- No authentication or authorization.
- No Swagger/OpenAPI UI.
- No task search.
- No Kanban view.

## Acceptance criteria
- [x] User can create, view, update, and delete a project.
- [x] User can create, view, update, and delete tasks within a project.
- [x] New tasks default to `TODO` and `MEDIUM`.
- [x] Invalid request payloads are rejected with useful validation errors.
- [x] Unknown project/task IDs return appropriate not-found responses.
- [x] Project deletion removes its associated tasks.
- [x] Task list filters correctly by status and priority, including combined filters.
- [x] Status can be changed from the list without opening the edit page.
- [x] Overdue tasks are identified correctly; completed tasks are never marked overdue.
- [x] Dashboard handles loading, empty, and error states.
- [x] Seed creates three projects and a useful variety of tasks without duplicates on repeated runs.
- [x] Automated tests cover critical business and user flows.
- [x] Both applications build successfully and instructions are documented.
