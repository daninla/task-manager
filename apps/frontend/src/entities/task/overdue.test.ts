import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatIsoDate, todayIsoDate } from '@/shared/lib/dates';
import { isOverdue } from './overdue';

describe('isOverdue', () => {
  it.each([
    ['2027-01-14', 'TODO', true],
    ['2027-01-14', 'IN_PROGRESS', true],
    ['2027-01-14', 'DONE', false],
    ['2027-01-15', 'TODO', false],
    ['2027-01-16', 'TODO', false],
    [null, 'TODO', false],
  ] as const)('due %s with status %s → %s', (dueDate, status, expected) => {
    expect(isOverdue({ dueDate, status }, '2027-01-15')).toBe(expected);
  });
});

describe('calendar dates across timezones', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each([
    ['Pacific/Honolulu', '2027-01-14'],
    ['UTC', '2027-01-15'],
    ['Pacific/Kiritimati', '2027-01-15'],
  ])('uses the local day in %s', (tz, today) => {
    vi.stubEnv('TZ', tz);
    expect(todayIsoDate(new Date('2027-01-15T05:00:00Z'))).toBe(today);
    expect(formatIsoDate('2027-01-15', 'en')).toBe('Jan 15, 2027');
  });
});
