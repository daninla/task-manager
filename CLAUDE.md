# Project instructions

## Goal
Build the Task Management Dashboard described in `docs/SPEC.md`. Read `docs/DECISIONS.md`, `docs/ARCHITECTURE.md`, `docs/DATABASE.md`, `docs/API.md`, and `docs/PLAN.md` before implementation.

## Non-negotiable workflow
- The lead agent owns planning, integration, progress tracking, and final verification.
- Implement in small, verifiable stages. Delegate to at most one code-writing subagent at a time.
- Never run two code-writing agents concurrently in the same working tree.
- Before delegating, define exact files/scope and acceptance criteria. After delegation, inspect the diff and run relevant checks before proceeding.
- Review agents are read-only. They must not edit files.
- Keep `docs/PROGRESS.md` current after each completed stage.
- Do not stop after planning. Continue through implementation, migrations, tests, and verification unless blocked by a genuine external dependency.
- Do not fabricate test results, commands, screenshots, or completion status.
- Do not commit unless explicitly asked.

## Engineering rules
- TypeScript strict mode. Avoid `any`; use `unknown` and narrow it.
- Validate all external input at the API boundary with shared Zod schemas.
- Keep business logic in services; controllers handle HTTP concerns; repositories encapsulate Prisma access.
- Keep frontend server state in TanStack Query. Zustand is only for genuinely shared client/UI state; local component state stays local.
- Use Axios through the single client in `shared/api/client.ts`; do not call `fetch` or Axios elsewhere.
- Prefer small dependencies and native platform features.
- No authentication, Swagger, task search, Kanban, or unrelated features.
- Keep all UI text in the `shared/i18n` dictionaries (English and Ukrainian) and all colors as `light-dark()` tokens in `app/styles.css`.
- Use accessible semantic HTML, keyboard support, clear focus states, and responsive layouts.
- Handle loading, empty, error, and success states.
- Use UTC-safe persistence and date-only semantics for due dates; do not introduce time-of-day semantics where the product only asks for a calendar date.
- Keep secrets out of Git. Provide `.env.example`, never a real `.env`.

## Quality gates
Before declaring completion, run applicable format/lint, typecheck, unit/integration tests, production builds, database migration/seed checks, and Playwright E2E tests. If a check cannot run, explain why and what remains unverified.
