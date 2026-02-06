// Simple HTTP abstraction

export interface HttpClient {
  post<T>(url: string, body: unknown, headers: Record<string, string>): Promise<HttpResponse<T>>;
}

export interface HttpResponse<T> {
  status: number;
  data: T;
}
