import { HttpClient, HttpResponse } from './types';

export class NodeHttpClient implements HttpClient {
  async post<T>(url: string, body: unknown, headers: Record<string, string>): Promise<HttpResponse<T>> {
    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...headers
      },
      body: typeof body === 'string' ? body : JSON.stringify(body)
    });

    const data = await response.json() as T;
    return { status: response.status, data };
  }
}
