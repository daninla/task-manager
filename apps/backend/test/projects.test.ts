import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { createTestApp, type TestApp, UNKNOWN_ID } from './test-app.js';

describe('Projects API', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  beforeEach(() => t.reset());
  afterAll(() => t.close());

  it('creates, reads, lists, updates and deletes a project', async () => {
    const created = await t
      .api()
      .post('/api/projects')
      .send({ name: '  Website ', description: '' })
      .expect(201);
    expect(created.body).toMatchObject({ name: 'Website', description: null });
    const url = `/api/projects/${created.body.id}`;

    expect((await t.api().get(url).expect(200)).body).toEqual(created.body);
    expect((await t.api().get('/api/projects').expect(200)).body).toEqual([created.body]);

    const updated = await t.api().patch(url).send({ description: 'New look' }).expect(200);
    expect(updated.body).toMatchObject({ name: 'Website', description: 'New look' });

    await t.api().delete(url).expect(204);
    await t.api().get(url).expect(404);
  });

  it('deletes the tasks of a deleted project only', async () => {
    const [doomed, kept] = await Promise.all(
      ['Doomed', 'Kept'].map((name) =>
        t.prisma.project.create({ data: { name, tasks: { create: { title: name } } } }),
      ),
    );
    await t.api().delete(`/api/projects/${doomed?.id}`).expect(204);
    const tasks = await t.prisma.task.findMany();
    expect(tasks.map((task) => task.projectId)).toEqual([kept?.id]);
  });

  it('reports field errors in a consistent shape', async () => {
    const { body } = await t.api().post('/api/projects').send({ name: '  ' }).expect(400);
    expect(body).toEqual({
      statusCode: 400,
      error: 'Bad Request',
      message: 'Validation failed',
      details: [{ path: 'name', message: 'Name is required' }],
    });
  });

  it('rejects missing, malformed and empty bodies', async () => {
    await t.api().post('/api/projects').expect(400);
    const malformed = await t
      .api()
      .post('/api/projects')
      .set('Content-Type', 'application/json')
      .send('{"name":')
      .expect(400);
    expect(malformed.body).toMatchObject({ statusCode: 400, error: 'Bad Request' });
    await t.api().patch(`/api/projects/${UNKNOWN_ID}`).send({}).expect(400);
  });

  it('accepts JSON only, so other sites cannot submit forms to the API', async () => {
    await t.api().post('/api/projects').type('form').send({ name: 'Forged' }).expect(400);
    await t.api().post('/api/projects').type('text').send('{"name":"Forged"}').expect(400);
    expect(await t.prisma.project.count()).toBe(0);
  });

  it('does not reveal the server framework', async () => {
    const { headers } = await t.api().get('/api/projects').expect(200);
    expect(headers).not.toHaveProperty('x-powered-by');
  });

  it('returns 400 for malformed IDs and 404 for unknown ones', async () => {
    const malformed = await t.api().get('/api/projects/42').expect(400);
    expect(malformed.body.details).toEqual([
      { path: 'projectId', message: 'Must be a valid UUID' },
    ]);
    const url = `/api/projects/${UNKNOWN_ID}`;
    const missing = await t.api().get(url).expect(404);
    expect(missing.body).toEqual({
      statusCode: 404,
      error: 'Not Found',
      message: 'Project not found',
    });
    await t.api().patch(url).send({ name: 'X' }).expect(404);
    await t.api().delete(url).expect(404);
    const route = await t.api().get('/api/nope').expect(404);
    expect(route.body).toMatchObject({ statusCode: 404, error: 'Not Found' });
  });
});
