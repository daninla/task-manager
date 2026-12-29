import { STATUS_CODES } from 'node:http';
import {
  type ArgumentsHost,
  Catch,
  type ExceptionFilter,
  HttpException,
  Logger,
} from '@nestjs/common';
import type { ApiErrorBody, ApiErrorDetail } from '@task-manager/shared';
import type { Response } from 'express';

/** Renders every failure as `ApiErrorBody`; unexpected errors are logged, never exposed. */
@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  private readonly logger = new Logger(ApiExceptionFilter.name);

  catch(exception: unknown, host: ArgumentsHost): void {
    const body = this.toBody(exception);
    if (body.statusCode >= 500) {
      this.logger.error(exception instanceof Error ? exception.stack : String(exception));
    }
    host.switchToHttp().getResponse<Response>().status(body.statusCode).json(body);
  }

  private toBody(exception: unknown): ApiErrorBody {
    const statusCode = getStatus(exception);
    const error = STATUS_CODES[statusCode] ?? 'Error';
    if (statusCode >= 500 || !(exception instanceof Error)) {
      return { statusCode, error, message: 'Something went wrong. Please try again.' };
    }
    const details = getDetails(exception);
    return { statusCode, error, message: exception.message, ...(details && { details }) };
  }
}

function getStatus(exception: unknown): number {
  if (exception instanceof HttpException) {
    return exception.getStatus();
  }
  // Errors raised by Express middleware, e.g. the body parser's 413.
  if (exception instanceof Error && 'status' in exception) {
    const { status } = exception;
    if (typeof status === 'number' && status >= 400 && status < 500) {
      return status;
    }
  }
  return 500;
}

function getDetails(exception: Error): ApiErrorDetail[] | undefined {
  const response = exception instanceof HttpException ? exception.getResponse() : undefined;
  return typeof response === 'object' && 'details' in response
    ? (response.details as ApiErrorDetail[])
    : undefined;
}
