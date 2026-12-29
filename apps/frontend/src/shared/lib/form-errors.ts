import type { FieldValues, Path, UseFormSetError } from 'react-hook-form';
import { ApiError } from '@/shared/api/client';

/** Shows server-side validation next to its field and everything else above the form. */
export function applyServerError<TValues extends FieldValues>(
  error: unknown,
  fields: readonly Path<TValues>[],
  setError: UseFormSetError<TValues>,
): void {
  const details = error instanceof ApiError ? error.details : [];
  let matched = false;
  for (const { path, message } of details) {
    const field = fields.find((name) => name === path);
    if (field) {
      setError(field, { type: 'server', message });
      matched = true;
    }
  }
  if (!matched) {
    const message = error instanceof Error ? error.message : 'Something went wrong';
    setError('root', { type: 'server', message });
  }
}
