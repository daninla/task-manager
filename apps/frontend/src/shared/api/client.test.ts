import { describe, expect, it } from 'vitest';
import { mockHttp } from '@/test/mock-http';
import { ApiError, apiRequest } from './client';

describe('apiRequest', () => {
  it('sends JSON and returns the parsed body', async () => {
    const adapter = mockHttp(() => Response.json({ id: '1' }, { status: 201 }));
    await expect(apiRequest('/projects', { method: 'POST', body: { name: 'A' } })).resolves.toEqual(
      { id: '1' },
    );
    expect(adapter).toHaveBeenCalledWith(
      expect.objectContaining({
        baseURL: '/api',
        url: '/projects',
        method: 'post',
        data: '{"name":"A"}',
      }),
    );
  });

  it('handles 204 responses', async () => {
    mockHttp(() => new Response(null, { status: 204 }));
    await expect(apiRequest('/tasks/1', { method: 'DELETE' })).resolves.not.toThrow();
  });

  it('exposes API error details', async () => {
    const details = [{ path: 'name', message: 'Name is required' }];
    mockHttp(() => Response.json({ message: 'Validation failed', details }, { status: 400 }));
    await expect(apiRequest('/projects')).rejects.toMatchObject({
      message: 'Validation failed',
      status: 400,
      details,
    });
  });

  it('reports the status of non-JSON errors and 0 for network failures', async () => {
    mockHttp(() => new Response('<html>', { status: 502 }));
    await expect(apiRequest('/projects')).rejects.toMatchObject({
      name: 'ApiError',
      status: 502,
    });
    mockHttp(() => new TypeError('Failed to fetch'));
    await expect(apiRequest('/projects')).rejects.toMatchObject({ name: 'ApiError', status: 0 });
  });

  it('rejects a successful response that is not JSON', async () => {
    mockHttp(() => new Response('<html>', { status: 200 }));
    await expect(apiRequest('/projects')).rejects.toThrow(ApiError);
  });
});
