import { describe, expect, it } from 'vitest';
import {
  createProjectSchema,
  createTaskSchema,
  taskFiltersSchema,
  updateProjectSchema,
  updateTaskSchema,
} from './index.js';

describe('project schemas', () => {
  it('trims the name and normalizes a blank description to null', () => {
    expect(createProjectSchema.parse({ name: '  Website  ', description: '  ' })).toEqual({
      name: 'Website',
      description: null,
    });
  });

  it.each([{}, { name: '   ' }, { name: 'x'.repeat(121) }, { name: 5 }, { name: 'a\u0000b' }])(
    'rejects invalid payload %j',
    (payload) => {
      expect(createProjectSchema.safeParse(payload).success).toBe(false);
    },
  );

  it('rejects empty updates and unknown fields', () => {
    expect(updateProjectSchema.safeParse({}).success).toBe(false);
    expect(updateProjectSchema.safeParse({ id: 'x' }).success).toBe(false);
    expect(updateProjectSchema.parse({ description: null })).toEqual({ description: null });
  });
});

describe('task schemas', () => {
  it('applies creation defaults', () => {
    expect(createTaskSchema.parse({ title: 'Task' })).toEqual({
      title: 'Task',
      status: 'TODO',
      priority: 'MEDIUM',
    });
  });

  it('never applies defaults to updates', () => {
    expect(updateTaskSchema.parse({ title: 'Renamed' })).toEqual({ title: 'Renamed' });
  });

  it.each(['2027-02-29', '2027-13-01', '2027-1-5', '2027-01-15T00:00:00Z', 'soon', '0000-01-01'])(
    'rejects due date %s',
    (dueDate) => {
      expect(createTaskSchema.safeParse({ title: 'Task', dueDate }).success).toBe(false);
    },
  );

  it.each([
    ['2028-02-29', '2028-02-29'],
    ['', null],
    [null, null],
  ])('accepts due date %j', (dueDate, expected) => {
    expect(createTaskSchema.parse({ title: 'Task', dueDate }).dueDate).toBe(expected);
  });

  it('rejects unknown enum values and moving a task between projects', () => {
    expect(createTaskSchema.safeParse({ title: 'Task', status: 'BLOCKED' }).success).toBe(false);
    expect(taskFiltersSchema.safeParse({ priority: 'URGENT' }).success).toBe(false);
    expect(
      updateTaskSchema.safeParse({ projectId: '11111111-1111-4111-8111-111111111111' }).success,
    ).toBe(false);
  });
});
