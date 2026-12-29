import { afterEach, describe, expect, it, vi } from 'vitest';
import { formatCalendarDate, parseCalendarDate } from './calendar-date.js';

describe('calendar date conversion', () => {
  afterEach(() => {
    vi.unstubAllEnvs();
  });

  it.each(['UTC', 'Pacific/Honolulu', 'Pacific/Kiritimati'])('does not shift days in %s', (tz) => {
    vi.stubEnv('TZ', tz);
    for (const day of ['2026-12-31', '2027-01-01', '2028-02-29', '2027-03-28']) {
      expect(formatCalendarDate(parseCalendarDate(day))).toBe(day);
    }
  });
});
