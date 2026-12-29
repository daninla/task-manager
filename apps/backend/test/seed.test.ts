import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';
import { formatCalendarDate } from '../src/common/calendar-date.js';
import { seedDatabase } from '../prisma/seed-data.js';
import { createTestApp, type TestApp } from './test-app.js';

describe('Seed', () => {
  let t: TestApp;
  beforeAll(async () => {
    t = await createTestApp();
  });
  beforeEach(() => t.reset());
  afterAll(() => t.close());

  it('is idempotent and covers the required variety', async () => {
    const now = new Date(2027, 0, 15, 23, 30);
    const expected = await seedDatabase(t.prisma, now);
    await seedDatabase(t.prisma, now);

    const tasks = await t.prisma.task.findMany();
    expect(await t.prisma.project.count()).toBe(3);
    expect(tasks).toHaveLength(expected.tasks);

    const isPast = (date: Date | null) => date !== null && formatCalendarDate(date) < '2027-01-15';
    expect(tasks.some((task) => isPast(task.dueDate) && task.status !== 'DONE')).toBe(true);
    expect(tasks.some((task) => isPast(task.dueDate) && task.status === 'DONE')).toBe(true);
    expect(tasks.some((task) => task.dueDate === null)).toBe(true);
    expect(tasks.some((task) => task.dueDate && !isPast(task.dueDate))).toBe(true);
    expect(new Set(tasks.map((task) => task.status)).size).toBe(3);
    expect(new Set(tasks.map((task) => task.priority)).size).toBe(3);
  });
});
