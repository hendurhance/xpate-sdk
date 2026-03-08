import { describe, it, expect, vi, beforeEach } from 'vitest';
import { HttpClient } from '../src/client';
import {
  XpateError,
  XpateValidationError,
  XpateAuthenticationError,
  XpateAuthorizationError,
  XpateNotFoundError,
  XpateConflictError,
  XpateTimeoutError,
} from '../src/errors';

function mockFetch(response: Partial<Response>) {
  const fn = vi.fn().mockResolvedValue({
    ok: true,
    status: 200,
    text: async () => JSON.stringify({}),
    json: async () => ({}),
    ...response,
  });
  vi.stubGlobal('fetch', fn);
  return fn;
}

describe('HttpClient', () => {
  beforeEach(() => {
    vi.restoreAllMocks();
  });

  it('sends GET requests with correct headers', async () => {
    const fetchMock = mockFetch({
      ok: true,
      text: async () => JSON.stringify({ id: '123' }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: { Authorization: 'Basic abc' },
    });

    const result = await client.get<{ id: string }>('/v1/orders/123');

    expect(result).toEqual({ id: '123' });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/v1/orders/123',
      expect.objectContaining({
        method: 'GET',
        headers: expect.objectContaining({
          Authorization: 'Basic abc',
          'Content-Type': 'application/json',
          Accept: 'application/json',
        }),
      }),
    );
  });

  it('sends GET requests with query parameters', async () => {
    const fetchMock = mockFetch({
      ok: true,
      text: async () => JSON.stringify([]),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    await client.get('/v1/items', { status: 'active', limit: '10' });

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/v1/items?status=active&limit=10',
      expect.anything(),
    );
  });

  it('sends POST requests with JSON body', async () => {
    const fetchMock = mockFetch({
      ok: true,
      text: async () => JSON.stringify({ id: 'new' }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: { Authorization: 'Bearer tok' },
    });

    const result = await client.post('/v1/orders/', { amount: 100 });

    expect(result).toEqual({ id: 'new' });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/v1/orders/',
      expect.objectContaining({
        method: 'POST',
        body: JSON.stringify({ amount: 100 }),
      }),
    );
  });

  it('sends POST requests without body', async () => {
    const fetchMock = mockFetch({
      ok: true,
      text: async () => JSON.stringify({ status: 'ok' }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    await client.post('/v1/captures/');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/v1/captures/',
      expect.objectContaining({
        method: 'POST',
        body: undefined,
      }),
    );
  });

  it('handles empty response body (204)', async () => {
    mockFetch({
      ok: true,
      status: 204,
      text: async () => '',
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    const result = await client.post('/v1/void/');
    expect(result).toBeUndefined();
  });

  it('throws XpateValidationError on 400', async () => {
    mockFetch({
      ok: false,
      status: 400,
      json: async () => ({ error: { detail: 'Bad request' } }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    await expect(client.post('/v1/orders/')).rejects.toThrow(XpateValidationError);
  });

  it('throws XpateAuthenticationError on 401', async () => {
    mockFetch({
      ok: false,
      status: 401,
      json: async () => ({ error: { detail: 'Unauthorized' } }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    await expect(client.get('/v1/orders/x')).rejects.toThrow(XpateAuthenticationError);
  });

  it('throws XpateAuthorizationError on 403', async () => {
    mockFetch({
      ok: false,
      status: 403,
      json: async () => ({ error: { detail: 'Forbidden' } }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    await expect(client.get('/v1/orders/x')).rejects.toThrow(XpateAuthorizationError);
  });

  it('throws XpateNotFoundError on 404', async () => {
    mockFetch({
      ok: false,
      status: 404,
      json: async () => ({ error: { detail: 'Not found' } }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    await expect(client.get('/v1/orders/x')).rejects.toThrow(XpateNotFoundError);
  });

  it('throws XpateConflictError on 409', async () => {
    mockFetch({
      ok: false,
      status: 409,
      json: async () => ({ error: { detail: 'Conflict' } }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    await expect(client.post('/v1/void/')).rejects.toThrow(XpateConflictError);
  });

  it('throws XpateError on 500', async () => {
    mockFetch({
      ok: false,
      status: 500,
      json: async () => ({ error: { detail: 'Server error' } }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    const err = await client.post('/v1/orders/').catch((e: XpateError) => e);
    expect(err).toBeInstanceOf(XpateError);
    expect(err.status).toBe(500);
    expect(err.message).toBe('Server error');
  });

  it('handles non-JSON error responses gracefully', async () => {
    mockFetch({
      ok: false,
      status: 502,
      json: async () => { throw new Error('not json'); },
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    const err = await client.get('/v1/x').catch((e: XpateError) => e);
    expect(err).toBeInstanceOf(XpateError);
    expect(err.status).toBe(502);
  });

  it('strips trailing slash from base URL', async () => {
    const fetchMock = mockFetch({
      ok: true,
      text: async () => JSON.stringify({}),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com/',
      headers: {},
    });

    await client.get('/v1/test');

    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/v1/test',
      expect.anything(),
    );
  });

  it('sends PATCH requests with JSON body', async () => {
    const fetchMock = mockFetch({
      ok: true,
      text: async () => JSON.stringify({ updated: true }),
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    const result = await client.patch('/v1/items/1', { name: 'updated' });

    expect(result).toEqual({ updated: true });
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/v1/items/1',
      expect.objectContaining({
        method: 'PATCH',
        body: JSON.stringify({ name: 'updated' }),
      }),
    );
  });

  it('sends DELETE requests', async () => {
    const fetchMock = mockFetch({
      ok: true,
      status: 204,
      text: async () => '',
    });

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
    });

    const result = await client.delete('/v1/items/1');

    expect(result).toBeUndefined();
    expect(fetchMock).toHaveBeenCalledWith(
      'https://api.example.com/v1/items/1',
      expect.objectContaining({ method: 'DELETE' }),
    );
  });

  it('throws XpateTimeoutError on request timeout', async () => {
    const abortError = new DOMException('The operation was aborted', 'AbortError');
    vi.stubGlobal('fetch', vi.fn().mockRejectedValue(abortError));

    const client = new HttpClient({
      baseUrl: 'https://api.example.com',
      headers: {},
      timeout: 1,
    });

    const err = await client.get('/v1/slow').catch((e: XpateError) => e);
    expect(err).toBeInstanceOf(XpateTimeoutError);
    expect(err.status).toBe(0);
    expect(err.message).toBe('Request timed out');
  });
});
