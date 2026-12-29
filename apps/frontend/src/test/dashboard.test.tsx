import { screen, waitFor, within } from '@testing-library/react';
import type { Task } from '@task-manager/shared';
import { describe, expect, it } from 'vitest';
import { mockApi, project, renderApp, task } from '@/test/render-app';

const website = project('p1', 'Website');
const mobile = project('p2', 'Mobile');

/** A tiny stateful API with one project page worth of tasks. */
function mockProjectApi(tasks: Task[]) {
  return mockApi({
    'GET /projects': () => Response.json([website, mobile]),
    'GET /projects/p1/tasks': ({ url }) => {
      const status = url.searchParams.get('status');
      const priority = url.searchParams.get('priority');
      return Response.json(
        tasks.filter(
          (item) =>
            (!status || item.status === status) && (!priority || item.priority === priority),
        ),
      );
    },
    'GET /projects/p2/tasks': () => Response.json([]),
    'PATCH /tasks/t1/status': ({ body }) => {
      const updated = { ...tasks.find(({ id }) => id === 't1'), ...(body as object) } as Task;
      tasks = tasks.map((item) => (item.id === 't1' ? updated : item));
      return Response.json(updated);
    },
    'DELETE /projects/p1': () => new Response(null, { status: 204 }),
  });
}

describe('dashboard', () => {
  it('shows the empty state when there are no projects', async () => {
    mockApi({ 'GET /projects': () => Response.json([]) });
    renderApp('/');
    expect(await screen.findByRole('heading', { name: 'Create your first project' })).toBeVisible();
  });

  it('opens the first project and marks only unfinished past-due tasks as overdue', async () => {
    mockProjectApi([
      task({ id: 't1', title: 'Late', dueDate: '2020-01-01' }),
      task({ id: 't2', title: 'Finished', dueDate: '2020-01-01', status: 'DONE' }),
    ]);
    const { router } = renderApp('/');
    const [late, finished] = await screen.findAllByRole('listitem').then(async () => {
      const list = await screen.findByRole('list', { name: 'Tasks' });
      return within(list).getAllByRole('listitem');
    });
    expect(router.state.location.pathname).toBe('/projects/p1');
    expect(late).toHaveTextContent('Overdue');
    expect(finished).not.toHaveTextContent('Overdue');
  });

  it('offers a retry when tasks fail to load', async () => {
    let healthy = false;
    mockApi({
      'GET /projects': () => Response.json([website]),
      'GET /projects/p1/tasks': () =>
        healthy
          ? Response.json([task({ id: 't1', title: 'Recovered' })])
          : Response.json({ message: 'Something went wrong' }, { status: 500 }),
    });
    const { user } = renderApp('/projects/p1');
    expect(await screen.findByRole('alert')).toHaveTextContent('Could not load tasks');
    healthy = true;
    await user.click(screen.getByRole('button', { name: 'Try again' }));
    expect(await screen.findByRole('link', { name: 'Recovered' })).toBeVisible();
  });

  it('shows not found for an unknown project', async () => {
    mockProjectApi([]);
    renderApp('/projects/unknown');
    expect(await screen.findByRole('heading', { name: 'Project not found' })).toBeVisible();
  });
});

describe('task list', () => {
  it('combines filters, stores them in the URL and clears them', async () => {
    mockProjectApi([
      task({ id: 't1', title: 'A', priority: 'HIGH' }),
      task({ id: 't2', title: 'B', priority: 'LOW' }),
      task({ id: 't3', title: 'C', status: 'DONE', priority: 'HIGH' }),
    ]);
    const { user, router } = renderApp('/projects/p1?status=BOGUS');
    await screen.findByRole('link', { name: 'B' });

    await user.click(screen.getByRole('radio', { name: 'To do' }));
    await user.selectOptions(screen.getByLabelText('Filter by priority'), 'High');
    await waitFor(() => {
      expect(screen.queryByRole('link', { name: 'B' })).not.toBeInTheDocument();
      expect(screen.queryByRole('link', { name: 'C' })).not.toBeInTheDocument();
    });
    expect(screen.getByRole('link', { name: 'A' })).toBeVisible();
    expect(router.state.location.search).toBe('?status=TODO&priority=HIGH');

    await user.click(screen.getByRole('button', { name: 'Clear filters' }));
    expect(await screen.findByRole('link', { name: 'C' })).toBeVisible();
  });

  it('changes the status inline', async () => {
    const httpMock = mockProjectApi([task({ id: 't1', title: 'A' })]);
    const { user } = renderApp('/projects/p1');
    const select = await screen.findByLabelText('Status of A');
    await user.selectOptions(select, 'Done');
    await waitFor(() => expect(select).toHaveAttribute('aria-busy', 'false'));
    expect(select).toHaveValue('DONE');
    expect(httpMock).toHaveBeenCalledWith(
      expect.objectContaining({
        url: '/tasks/t1/status',
        method: 'patch',
        data: '{"status":"DONE"}',
      }),
    );
  });

  it('applies the last of several quick status changes', async () => {
    const httpMock = mockProjectApi([task({ id: 't1', title: 'A' })]);
    const { user } = renderApp('/projects/p1');
    const select = await screen.findByLabelText('Status of A');
    await user.selectOptions(select, 'In progress');
    await user.selectOptions(select, 'Done');
    await waitFor(() => expect(select).toHaveAttribute('aria-busy', 'false'));
    expect(select).toHaveValue('DONE');
    expect(httpMock.mock.calls.filter(([{ method }]) => method === 'patch')).toHaveLength(2);
  });

  it('restores the status and explains a failed change', async () => {
    mockApi({
      'GET /projects': () => Response.json([website]),
      'GET /projects/p1/tasks': () => Response.json([task({ id: 't1', title: 'A' })]),
      'PATCH /tasks/t1/status': () => Response.json({ message: 'Task not found' }, { status: 404 }),
    });
    const { user } = renderApp('/projects/p1');
    const select = await screen.findByLabelText('Status of A');
    await user.selectOptions(select, 'Done');
    expect(
      await screen.findByText('Status not changed. It no longer exists. It may have been deleted.'),
    ).toBeVisible();
    expect(select).toHaveValue('TODO');
  });
});

describe('task page', () => {
  it('shows the description and changes the status without opening the form', async () => {
    let current = task({ id: 't1', title: 'Plan', description: 'First line' });
    mockApi({
      'GET /projects': () => Response.json([website]),
      'GET /projects/p1/tasks': () => Response.json([current]),
      'GET /tasks/t1': () => Response.json(current),
      'PATCH /tasks/t1/status': ({ body }) => {
        current = { ...current, ...(body as object) };
        return Response.json(current);
      },
    });
    const { user, router } = renderApp('/projects/p1?status=TODO');
    await user.click(await screen.findByRole('link', { name: 'Plan' }));
    expect(await screen.findByText('First line')).toBeVisible();
    expect(router.state.location.pathname).toBe('/projects/p1/tasks/t1');
    expect(screen.queryByRole('textbox')).not.toBeInTheDocument();

    const select = screen.getByLabelText('Status of Plan');
    await user.selectOptions(select, 'Done');
    await waitFor(() => expect(select).toHaveAttribute('aria-busy', 'false'));
    expect(select).toHaveValue('DONE');
    expect(screen.getByRole('link', { name: 'Website', current: false })).toHaveAttribute(
      'href',
      '/projects/p1?status=TODO',
    );
  });

  it('opens the form with fresh values and returns to the task', async () => {
    let title = 'Plan';
    mockApi({
      'GET /projects': () => Response.json([website]),
      'GET /tasks/t1': () => Response.json(task({ id: 't1', title })),
    });
    const { user, router } = renderApp('/projects/p1/tasks/t1');
    const edit = await screen.findByRole('link', { name: 'Edit' });
    title = 'Renamed elsewhere';
    await user.click(edit);
    expect(await screen.findByLabelText('Title')).toHaveValue('Renamed elsewhere');
    await user.click(screen.getByRole('link', { name: 'Cancel' }));
    expect(router.state.location.pathname).toBe('/projects/p1/tasks/t1');
  });
});

describe('project deletion', () => {
  it('warns about tasks and moves to a remaining project', async () => {
    mockProjectApi([]);
    const { user, router } = renderApp('/projects/p1');
    await user.click(await screen.findByRole('button', { name: 'Delete' }));
    const dialog = screen.getByRole('alertdialog', { name: 'Delete project?' });
    expect(dialog).toHaveTextContent('Website and all of its tasks will be permanently deleted');
    await user.click(within(dialog).getByRole('button', { name: 'Delete project' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/projects/p2'));
  });
});
