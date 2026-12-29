import type { FieldError } from 'react-hook-form';
import { ApiError } from '@/shared/api/client';
import { type Language, usePreferences } from '@/shared/preferences/store';
import { en, type Messages } from './en';
import { uk } from './uk';

/** To add a language: add its code to `LANGUAGES`, a dictionary here and its own name below. */
const dictionaries: Record<Language, Messages> = { en, uk };

/** Every language is listed under its own name, whatever the current one is. */
export const LANGUAGE_NAMES: Record<Language, string> = { en: 'English', uk: 'Українська' };

export type { Messages };

/** The interface texts in the current language: `const t = useMessages(); t.tasks.new`. */
export const useMessages = (): Messages =>
  dictionaries[usePreferences((preferences) => preferences.language)];

export function describeError(error: unknown, { errors }: Messages): string {
  if (!(error instanceof ApiError)) return errors.server;
  if (error.status === 0) return errors.network;
  if (error.status === 404) return errors.notFound;
  return error.isClientError ? errors.invalid : errors.server;
}

/** Translates a schema error by its Zod issue code. */
export function describeFieldError(
  error: FieldError | undefined,
  field: string,
  { validation }: Messages,
): string | undefined {
  switch (error?.type) {
    case undefined:
      return undefined;
    case 'too_small':
      return validation.required(field);
    case 'too_big':
      return validation.tooLong(field);
    default:
      return validation.invalid(field);
  }
}
