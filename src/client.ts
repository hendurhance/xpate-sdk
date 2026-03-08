import {
  XpateError,
  XpateValidationError,
  XpateAuthenticationError,
  XpateAuthorizationError,
  XpateNotFoundError,
  XpateConflictError,
  XpateTimeoutError,
  type XpateErrorResponse,
} from './errors';

const SDK_VERSION = '1.0.0';

export interface HttpClientOptions {
  baseUrl: string;
  headers: Record<string, string>;
  timeout?: number;
}

export class HttpClient {
  private readonly baseUrl: string;
  private readonly headers: Record<string, string>;
  private readonly timeout: number;

  constructor(options: HttpClientOptions) {
    this.baseUrl = options.baseUrl.replace(/\/+$/, '');
    this.headers = {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      'User-Agent': `xpate-sdk-typescript/${SDK_VERSION}`,
      ...options.headers,
    };
    this.timeout = options.timeout ?? 30_000;
  }

  async get<T>(path: string, query?: Record<string, string>): Promise<T> {
    let url = `${this.baseUrl}${path}`;
    if (query) {
      const params = new URLSearchParams();
      for (const [key, value] of Object.entries(query)) {
        if (value !== undefined && value !== '') {
          params.append(key, value);
        }
      }
      const qs = params.toString();
      if (qs) url += `?${qs}`;
    }
    return this.request<T>(url, { method: 'GET' });
  }

  async post<T>(path: string, body?: unknown): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    return this.request<T>(url, {
      method: 'POST',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  async patch<T>(path: string, body?: unknown): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    return this.request<T>(url, {
      method: 'PATCH',
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  }

  async delete<T>(path: string): Promise<T> {
    const url = `${this.baseUrl}${path}`;
    return this.request<T>(url, { method: 'DELETE' });
  }

  private async request<T>(url: string, init: RequestInit): Promise<T> {
    const controller = new AbortController();
    const timeoutId = setTimeout(() => controller.abort(), this.timeout);

    try {
      const response = await fetch(url, {
        ...init,
        headers: this.headers,
        signal: controller.signal,
      });

      if (!response.ok) {
        let errorBody: XpateErrorResponse | null = null;
        try {
          errorBody = (await response.json()) as XpateErrorResponse;
        } catch {
          // Response body may not be JSON
        }
        throw this.createError(response.status, errorBody);
      }

      // Handle 204 No Content or empty responses
      const text = await response.text();
      if (!text) return undefined as T;
      return JSON.parse(text) as T;
    } catch (err) {
      if (err instanceof XpateError) throw err;
      if (err instanceof DOMException && err.name === 'AbortError') {
        throw new XpateTimeoutError();
      }
      throw err;
    } finally {
      clearTimeout(timeoutId);
    }
  }

  private createError(status: number, body: XpateErrorResponse | null): XpateError {
    const detail = body?.error?.detail ?? body?.error?.title ?? `HTTP ${status}`;
    switch (status) {
      case 400:
        return new XpateValidationError(detail, body);
      case 401:
        return new XpateAuthenticationError(detail, body);
      case 403:
        return new XpateAuthorizationError(detail, body);
      case 404:
        return new XpateNotFoundError(detail, body);
      case 409:
        return new XpateConflictError(detail, body);
      default:
        return new XpateError(detail, status, body);
    }
  }
}
