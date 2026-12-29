import { AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { vi } from 'vitest';
import { http } from '@/shared/api/client';

/** Answers API requests without a network. An `Error` stands for an unreachable server. */
export function mockHttp(respond: (config: InternalAxiosRequestConfig) => Response | Error) {
  const adapter = vi.fn(async (config: InternalAxiosRequestConfig) => {
    const result = respond(config);
    if (result instanceof Error) {
      throw new AxiosError(result.message, AxiosError.ERR_NETWORK, config);
    }
    const { status, statusText } = result;
    const response = { data: await result.text(), status, statusText, headers: {}, config };
    if (config.validateStatus?.(status) === false) {
      throw new AxiosError(`Status ${status}`, undefined, config, undefined, response);
    }
    return response;
  });
  http.defaults.adapter = adapter;
  return adapter;
}
