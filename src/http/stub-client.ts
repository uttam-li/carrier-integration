// Stub for testing without real API calls

import { HttpClient, HttpResponse } from './types';

export class StubHttpClient implements HttpClient {
  private stubs = new Map<string, any>();

  // Register mock response for URL
  mockResponse(url: string, data: any, status = 200) {
    this.stubs.set(url, { data, status });
  }

  async post<T>(url: string, _body: unknown, _headers: Record<string, string>): Promise<HttpResponse<T>> {
    const response = this.stubs.get(url);
    if (!response) {
      throw new Error(`No mock response configured for: ${url}`);
    }
    return response;
  }
}
