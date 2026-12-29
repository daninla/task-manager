import { z } from 'zod';

export const DESCRIPTION_MAX_LENGTH = 2000;

// PostgreSQL text columns cannot store NUL characters.
const hasNoNulCharacter = (value: string) => !value.includes('\u0000');
const NUL_MESSAGE = 'Contains an unsupported character';

export const requiredText = (label: string, maxLength: number) =>
  z
    .string(`${label} is required`)
    .trim()
    .min(1, `${label} is required`)
    .max(maxLength, `${label} must be at most ${maxLength} characters`)
    .refine(hasNoNulCharacter, NUL_MESSAGE);

/** Omitted stays `undefined` (unchanged on update); blank text is normalized to `null`. */
export const optionalDescription = z
  .string('Description must be text')
  .trim()
  .max(DESCRIPTION_MAX_LENGTH, `Description must be at most ${DESCRIPTION_MAX_LENGTH} characters`)
  .refine(hasNoNulCharacter, NUL_MESSAGE)
  .nullable()
  .transform((value) => value || null)
  .optional();

export const hasAtLeastOneField = (value: object) =>
  Object.values(value).some((field) => field !== undefined);
export const EMPTY_UPDATE_MESSAGE = 'Provide at least one field to update';

export const idSchema = z.uuid('Must be a valid UUID');

export interface ApiErrorDetail {
  /** Dot-separated path of the invalid field; empty when the whole payload is invalid. */
  path: string;
  message: string;
}

export interface ApiErrorBody {
  statusCode: number;
  error: string;
  message: string;
  details?: ApiErrorDetail[];
}
