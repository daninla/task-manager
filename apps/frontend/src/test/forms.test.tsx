import { screen, waitFor } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { mockApi, project, renderApp, task } from '@/test/render-app';

const website = project('p1', 'Website');
const mobile = project('p2', 'Mobile');

describe('project list freshness', () => {
  const failure = () => Response.json({ message: 'Something went wrong' }, { status: 500 });

  it('opens a created project even when the list cannot be refreshed', async () => {
    let created = false;
    mockApi({
      'GET /projects': () => (created ? failure() : Response.json([website])),
      'GET /projects/p2/tasks': () => Response.json([]),
      'POST /projects': () => {
        created = true;
        return Response.json(mobile, { status: 201 });
      },
    });
    const { user } = renderApp('/projects/new');
    await screen.findByRole('link', { name: 'Website' });
    await user.type(screen.getByLabelText('Name'), 'Mobile');
    await user.click(screen.getByRole('button', { name: 'Create project' }));
    expect(await screen.findByRole('heading', { name: 'Mobile' })).toBeVisible();
  });

  it('drops a project that was deleted elsewhere', async () => {
    let deleted = false;
    mockApi({
      'GET /projects': () => Response.json(deleted ? [mobile] : [website, mobile]),
      'PATCH /projects/p1': () => {
        deleted = true;
        return Response.json({ message: 'Project not found' }, { status: 404 });
      },
    });
    const { user } = renderApp('/projects/p1/edit');
    await user.type(await screen.findByLabelText('Name'), '!');
    await user.click(screen.getByRole('button', { name: 'Save changes' }));
    expect(await screen.findByRole('heading', { name: 'Project not found' })).toBeVisible();
    expect(screen.queryByRole('link', { name: 'Website' })).not.toBeInTheDocument();
  });
});

describe('forms', () => {
  it('validates the task title and submits normalized values with defaults', async () => {
    let created: unknown;
    mockApi({
      'GET /projects': () => Response.json([website]),
      'GET /projects/p1/tasks': () => Response.json([]),
      'POST /projects/p1/tasks': ({ body }) => {
        created = body;
        return Response.json(task({ id: 't1', title: 'Plan' }), { status: 201 });
      },
    });
    const { user, router } = renderApp('/projects/p1/tasks/new');
    await user.click(await screen.findByRole('button', { name: 'Create task' }));
    expect(await screen.findByText('Title is required')).toBeVisible();
    expect(screen.getByLabelText('Title')).toHaveFocus();
    expect(created).toBeUndefined();

    await user.type(screen.getByLabelText('Title'), '  Plan ');
    await user.click(screen.getByRole('button', { name: 'Create task' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/projects/p1'));
    expect(created).toEqual({
      title: 'Plan',
      description: null,
      status: 'TODO',
      priority: 'MEDIUM',
      dueDate: null,
    });
  });

  it('sends only edited fields when updating a task', async () => {
    let patch: unknown;
    mockApi({
      'GET /projects': () => Response.json([website]),
      'GET /projects/p1/tasks': () => Response.json([]),
      'GET /tasks/t1': () => Response.json(task({ id: 't1', title: 'Plan' })),
      'PATCH /tasks/t1': ({ body }) => {
        patch = body;
        return Response.json(task({ id: 't1', title: 'Plan', priority: 'HIGH' }));
      },
    });
    const { user, router } = renderApp('/projects/p1/tasks/t1/edit');
    await user.selectOptions(await screen.findByLabelText('Priority'), 'High');
    await user.click(screen.getByRole('button', { name: 'Save changes' }));
    await waitFor(() => expect(router.state.location.pathname).toBe('/projects/p1'));
    expect(patch).toEqual({ priority: 'HIGH' });
  });

  it('shows server errors next to the field, or above the form', async () => {
    const responses = [
      Response.json(
        { message: 'Validation failed', details: [{ path: 'name', message: 'Name is taken' }] },
        { status: 400 },
      ),
      Response.json({ message: 'Something went wrong' }, { status: 500 }),
    ];
    mockApi({
      'GET /projects': () => Response.json([]),
      'POST /projects': () => responses.shift() ?? Response.error(),
    });
    const { user } = renderApp('/projects/new');
    await user.type(screen.getByLabelText('Name'), 'Website');
    await user.click(screen.getByRole('button', { name: 'Create project' }));
    expect(await screen.findByText('Name is taken')).toBeVisible();
    await user.click(screen.getByRole('button', { name: 'Create project' }));
    expect(await screen.findByRole('alert')).toHaveTextContent('Something went wrong');
  });
});
