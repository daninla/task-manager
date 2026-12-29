import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { ApiError } from '@/shared/api/client';

/** Marks the fields the server rejected; any other failure is shown above the form. */
export function applyServerError<TValues extends FieldValues>(
  error: unknown,
  message: string,
  fields: readonly Path<TValues>[],
  setError: UseFormSetError<TValues>,
): void {
  const details = error instanceof ApiError ? error.details : [];
  const rejected = fields.filter((field) => details.some(({ path }) => path === field));
  for (const field of rejected) {
    setError(field, { type: 'server' });
  }
  if (rejected.length === 0) {
    setError('root', { message });
  }
}
