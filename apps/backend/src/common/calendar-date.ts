/** `YYYY-MM-DD` → the UTC-midnight Date that Prisma expects for `@db.Date` columns. */
export function parseCalendarDate(value: string): Date {
  return new Date(`${value}T00:00:00.000Z`);
}

/** Reads the UTC calendar day, so the result does not depend on the server timezone. */
export function formatCalendarDate(value: Date): string {
  return value.toISOString().slice(0, 10);
}
