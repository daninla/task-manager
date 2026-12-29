/** Today's calendar day in the user's timezone, as `YYYY-MM-DD`. */
export function todayIsoDate(now = new Date()): string {
  const year = String(now.getFullYear()).padStart(4, '0');
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/** The ISO day is parsed as UTC midnight, so it must be formatted in UTC as well. */
export const formatIsoDate = (isoDate: string, language: string): string =>
  new Date(isoDate).toLocaleDateString(language, {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    timeZone: 'UTC',
  });
