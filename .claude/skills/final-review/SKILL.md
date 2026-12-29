---
name: final-review
description: Use before declaring the assessment complete. Performs a scope, quality, and verification audit.
---

# Final review checklist

1. Compare implementation with every acceptance criterion in `docs/SPEC.md`.
2. Check for unrequested features and unnecessary dependencies.
3. Review API validation, error handling, status codes, and not-found cases.
4. Review Prisma relation behavior and migration/seed reproducibility.
5. Verify date-only due dates and overdue logic, including completed past-due tasks.
6. Verify TanStack Query invalidation and that Zustand does not duplicate server state.
7. Check accessible labels, keyboard navigation, focus, contrast, and responsive layouts.
8. Run read-only test-reviewer subagent and resolve high/critical findings.
9. Run all feasible quality gates and record actual results.
10. Ensure README setup instructions work from a clean checkout.
11. Search for secrets, debug statements, TODOs that block required functionality, and accidental files.
12. Update `docs/PROGRESS.md`.

Do not report completion if critical acceptance criteria remain unmet. Explain blockers precisely.
