import type { PipeTransform } from '@nestjs/common';
import { type ApiErrorDetail, idSchema } from '@task-manager/shared';
import type { z } from 'zod';
import { ValidationException } from './validation.exception.js';

/** Validates and transforms one request part (body, query or a single route param). */
export class ZodValidationPipe<TSchema extends z.ZodType> implements PipeTransform<
  unknown,
  z.output<TSchema>
> {
  constructor(
    private readonly schema: TSchema,
    private readonly fallbackPath = '',
  ) {}

  transform(value: unknown): z.output<TSchema> {
    const result = this.schema.safeParse(value);
    if (result.success) {
      return result.data;
    }
    const details: ApiErrorDetail[] = result.error.issues.map((issue) => ({
      path: issue.path.join('.') || this.fallbackPath,
      message: issue.message,
    }));
    throw new ValidationException(details);
  }
}

export const uuidParam = (name: string) => new ZodValidationPipe(idSchema, name);
