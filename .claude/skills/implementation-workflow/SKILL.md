---
name: implementation-workflow
description: Use when implementing a feature or stage in this repository. Enforces scoped, sequential implementation, verification, and progress tracking.
---

# Implementation workflow

1. Read the relevant specification, architecture, API, and decision documents.
2. Inspect the current implementation and Git diff before editing.
3. State the exact goal, acceptance criteria, and files in scope.
4. Implement the smallest complete vertical slice.
5. Add or update tests alongside behavior.
6. Run focused tests, typecheck, and lint for the changed area.
7. Inspect the diff for unrelated changes, duplicated logic, unsafe types, and scope creep.
8. Update `docs/PROGRESS.md` with actual outcomes.

## Orchestration rule
The lead agent must not run multiple code-writing subagents concurrently in the same working tree. Wait for each implementation agent, inspect its changes, and verify before delegating the next stage. Review agents are read-only.

## Completion
Report changed files, behavior, exact checks run, observed results, and unresolved risks. Never infer that a command succeeded.
