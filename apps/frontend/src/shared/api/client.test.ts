import { describe, expect, it, vi } from 'vitest';
import { ApiError, apiRequest } from './client';

const stubFetch = (response: Response | Error) =>
  vi.stubGlobal(
    'fetch',
    vi.fn(() => (response instanceof Error ? Promise.reject(response) : Promise.resolve(response))),
  );

describe('apiRequest', () => {
  it('sends JSON and returns the parsed body', async () => {
    stubFetch(Response.json({ id: '1' }, { status: 201 }));
    await expect(apiRequest('/projects', { method: 'POST', body: { name: 'A' } })).resolves.toEqual(
      { id: '1' },
    );
    expect(fetch).toHaveBeenCalledWith(
      '/api/projects',
      expect.objectContaining({ method: 'POST', body: '{"name":"A"}' }),
    );
  });

  it('handles 204 responses', async () => {
    stubFetch(new Response(null, { status: 204 }));
    await expect(apiRequest('/tasks/1', { method: 'DELETE' })).resolves.toBeUndefined();
  });

  it('exposes API error details', async () => {
    const details = [{ path: 'name', message: 'Name is required' }];
    stubFetch(Response.json({ message: 'Validation failed', details }, { status: 400 }));
    await expect(apiRequest('/projects')).rejects.toMatchObject({
      message: 'Validation failed',
      status: 400,
      details,
    });
  });

  it('gives readable messages for non-JSON errors and network failures', async () => {
    stubFetch(new Response('<html>', { status: 502 }));
    await expect(apiRequest('/projects')).rejects.toThrow('The server is unavailable');
    stubFetch(new TypeError('Failed to fetch'));
    await expect(apiRequest('/projects')).rejects.toThrow(ApiError);
  });
});
