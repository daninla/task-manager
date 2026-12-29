import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import type { Project, Task } from '@task-manager/shared';
import { createMemoryRouter, RouterProvider } from 'react-router';
import { vi } from 'vitest';
import { createQueryClient } from '../app/query-client';
import { routes } from '../app/routes';

const timestamps = { createdAt: '2026-01-01T00:00:00.000Z', updatedAt: '2026-01-01T00:00:00.000Z' };

export const project = (id: string, name: string): Project => ({
  id,
  name,
  description: null,
  ...timestamps,
});

export const task = (fields: Partial<Task> & Pick<Task, 'id' | 'title'>): Task => ({
  projectId: 'p1',
  description: null,
  status: 'TODO',
  priority: 'MEDIUM',
  dueDate: null,
  ...timestamps,
  ...fields,
});

type Handler = (request: { url: URL; body: unknown }) => Response;

/** Serves `"METHOD /path"` handlers in place of the API; anything else fails the request. */
export function mockApi(handlers: Record<string, Handler>) {
  const fetchMock = vi.fn((input: string, init?: RequestInit) => {
    const url = new URL(input, 'http://localhost');
    const handler = handlers[`${init?.method ?? 'GET'} ${url.pathname.replace('/api', '')}`];
    const body: unknown = typeof init?.body === 'string' ? JSON.parse(init.body) : undefined;
    return handler
      ? Promise.resolve(handler({ url, body }))
      : Promise.reject(new Error(`Unhandled request: ${init?.method} ${input}`));
  });
  vi.stubGlobal('fetch', fetchMock);
  return fetchMock;
}

export function renderApp(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  const queryClient = createQueryClient();
  queryClient.setDefaultOptions({ queries: { retry: false } });
  render(
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>,
  );
  return { router, user: userEvent.setup() };
}
