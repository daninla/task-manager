/** Keeps only the fields the user edited, so saving never reverts changes made elsewhere. */
export function pickDirty<T extends object>(
  values: T,
  dirtyFields: Partial<Record<keyof T, unknown>>,
): Partial<T> {
  return Object.fromEntries(
    Object.entries(values).filter(([name]) => dirtyFields[name as keyof T]),
  ) as Partial<T>;
}

export const isEmpty = (value: object): boolean => Object.keys(value).length === 0;
