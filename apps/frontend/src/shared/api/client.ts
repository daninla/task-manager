import type { ApiErrorBody, ApiErrorDetail } from '@task-manager/shared';
import axios from 'axios';

export const http = axios.create({
  baseURL: '/api',
  responseType: 'json',
  // Reject a successful response that is not JSON instead of returning its text as data.
  transitional: { silentJSONParsing: false },
});

export class ApiError extends Error {
  override name = 'ApiError';

  constructor(
    message: string,
    /** HTTP status, or 0 when the server could not be reached. */
    readonly status: number,
    readonly details: ApiErrorDetail[] = [],
  ) {
    super(message);
  }

  get isClientError(): boolean {
    return this.status >= 400 && this.status < 500;
  }
}

interface RequestOptions {
  method?: 'GET' | 'POST' | 'PATCH' | 'DELETE';
  body?: unknown;
  signal?: AbortSignal;
}

/** The caller names the response type; the API contract lives in `@task-manager/shared`. */
export async function apiRequest<T>(
  path: string,
  { method = 'GET', body, signal }: RequestOptions = {},
): Promise<T> {
  try {
    const response = await http.request<T>({ url: path, method, data: body, signal });
    return response.data;
  } catch (error) {
    if (!axios.isAxiosError<Partial<ApiErrorBody> | null>(error)) throw error;
    const { status = 0, data } = error.response ?? {};
    throw new ApiError(data?.message ?? error.message, status, data?.details);
  }
}
