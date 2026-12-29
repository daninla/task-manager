import { BadRequestException } from '@nestjs/common';
import type { ApiErrorDetail } from '@task-manager/shared';

export class ValidationException extends BadRequestException {
  constructor(readonly details: ApiErrorDetail[]) {
    super('Validation failed');
  }
}
