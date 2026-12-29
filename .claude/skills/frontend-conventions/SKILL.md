---
name: frontend-conventions
description: Use when building or reviewing React pages, features, forms, API calls, query caching, and dashboard UI.
---

# Frontend conventions

- Organize by app, pages, features, entities, and shared primitives where useful.
- Keep route components focused on composition; put reusable behavior in feature hooks/components.
- Use TanStack Query for remote data and mutation lifecycle.
- Use native fetch through one small typed API client.
- Use React Hook Form with shared Zod schemas via the resolver.
- Keep transient local UI state local. Use Zustand only for genuinely cross-route UI state.
- Define stable query keys and invalidate only affected data after mutations.
- Handle loading, empty, error, success, and destructive confirmation states.
- Use dedicated routes for create/edit forms.
- Support keyboard navigation, visible focus, labels, and accessible status/priority controls.
- Maintain the compact list UI in both themes and languages; do not add search or Kanban.
