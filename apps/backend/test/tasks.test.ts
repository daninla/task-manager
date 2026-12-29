import type { Task } from '@task-manager/shared';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestApp, type TestApp, UNKNOWN_ID } from './test-app.js';

describe('Tasks API', () => {
  let t: TestApp;
  let tasksUrl: string;

  beforeAll(async () => {
    t = await createTestApp();
  });
  beforeEach(async () => {
    await t.reset();
    const project = await t.prisma.project.create({ data: { name: 'Project' } });
    tasksUrl = `/api/projects/${project.id}/tasks`;
  });
  afterAll(() => t.close());

  const createTask = async (body: object): Promise<Task> =>
    (await t.api().post(tasksUrl).send(body).expect(201)).body;

  it('applies defaults on creation', async () => {
    expect(await createTask({ title: ' Wireframes ' })).toMatchObject({
      title: 'Wireframes',
      description: null,
      status: 'TODO',
      priority: 'MEDIUM',
      dueDate: null,
    });
  });

  it('updates only the provided fields and clears nullable ones', async () => {
    const task = await createTask({
      title: 'Task',
      description: 'Details',
      status: 'DONE',
      priority: 'HIGH',
      dueDate: '2027-01-15',
    });
    const url = `/api/tasks/${task.id}`;
    const renamed = await t.api().patch(url).send({ title: 'Renamed' }).expect(200);
    expect(renamed.body).toEqual({
      ...task,
      title: 'Renamed',
      updatedAt: renamed.body.updatedAt,
    });
    const cleared = await t.api().patch(url).send({ dueDate: null, description: null }).expect(200);
    expect(cleared.body).toMatchObject({ dueDate: null, description: null, status: 'DONE' });
  });

  it('changes the status through the dedicated endpoint', async () => {
    const task = await createTask({ title: 'Task', priority: 'LOW' });
    const url = `/api/tasks/${task.id}/status`;
    const { body } = await t.api().patch(url).send({ status: 'IN_PROGRESS' }).expect(200);
    expect(body).toMatchObject({ status: 'IN_PROGRESS', priority: 'LOW' });
    await t.api().patch(url).send({ status: 'BLOCKED' }).expect(400);
    await t.api().patch(url).send({}).expect(400);
  });

  it('deletes a task', async () => {
    const task = await createTask({ title: 'Task' });
    await t.api().delete(`/api/tasks/${task.id}`).expect(204);
    await t.api().get(`/api/tasks/${task.id}`).expect(404);
  });

  it('filters by status, priority and both', async () => {
    await createTask({ title: 'A', status: 'TODO', priority: 'HIGH' });
    await createTask({ title: 'B', status: 'TODO', priority: 'LOW' });
    await createTask({ title: 'C', status: 'DONE', priority: 'HIGH' });
    const titles = async (query: object) =>
      (await t.api().get(tasksUrl).query(query).expect(200)).body.map((task: Task) => task.title);

    expect(await titles({})).toEqual(['C', 'B', 'A']);
    expect(await titles({ status: 'TODO' })).toEqual(['B', 'A']);
    expect(await titles({ priority: 'HIGH' })).toEqual(['C', 'A']);
    expect(await titles({ status: 'TODO', priority: 'HIGH' })).toEqual(['A']);
    expect(await titles({ status: 'IN_PROGRESS' })).toEqual([]);
    await t.api().get(tasksUrl).query({ status: 'NOPE' }).expect(400);
    await t.api().get(tasksUrl).query({ stat: 'TODO' }).expect(400);
  });

  it('stores due dates as plain calendar days', async () => {
    for (const dueDate of ['2026-12-31', '2027-01-01', '2028-02-29']) {
      const task = await createTask({ title: 'Task', dueDate });
      const { body } = await t.api().get(`/api/tasks/${task.id}`).expect(200);
      expect(body.dueDate).toBe(dueDate);
      const [row] = await t.prisma.$queryRaw<{ day: string }[]>`
        SELECT "dueDate"::text AS day FROM "Task" WHERE id = ${task.id}::uuid`;
      expect(row?.day).toBe(dueDate);
    }
  });

  it('rejects invalid payloads', async () => {
    const { body } = await t
      .api()
      .post(tasksUrl)
      .send({ title: '', priority: 'URGENT', dueDate: '2027-02-30' })
      .expect(400);
    expect(body.details.map((detail: { path: string }) => detail.path).sort()).toEqual([
      'dueDate',
      'priority',
      'title',
    ]);
    const task = await createTask({ title: 'Task' });
    await t.api().patch(`/api/tasks/${task.id}`).send({ projectId: UNKNOWN_ID }).expect(400);
  });

  it('returns 404 for unknown projects and tasks', async () => {
    const unknownProject = `/api/projects/${UNKNOWN_ID}/tasks`;
    await t.api().get(unknownProject).expect(404);
    const created = await t.api().post(unknownProject).send({ title: 'Task' }).expect(404);
    expect(created.body.message).toBe('Project not found');

    const unknownTask = `/api/tasks/${UNKNOWN_ID}`;
    await t.api().get(unknownTask).expect(404);
    await t.api().patch(unknownTask).send({ title: 'X' }).expect(404);
    await t.api().patch(`${unknownTask}/status`).send({ status: 'DONE' }).expect(404);
    await t.api().delete(unknownTask).expect(404);
    await t.api().get('/api/tasks/not-a-uuid').expect(400);
  });
});
