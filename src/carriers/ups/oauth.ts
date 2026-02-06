// OAuth token manager - simple in-memory cache

import { HttpClient } from '../../http';
import { AuthenticationError } from '../../domain';
import { UPSOAuthResponse } from './types';

interface TokenCache {
  token: string;
  expiresAt: number;
}

export class OAuthManager {
  private cache?: TokenCache;

  constructor(
    private baseUrl: string,
    private clientId: string,
    private clientSecret: string,
    private http: HttpClient
  ) {}

  async getToken(): Promise<string> {
    // Return cached if valid
    if (this.cache && Date.now() < this.cache.expiresAt) {
      return this.cache.token;
    }

    // Fetch new token
    const credentials = Buffer.from(`${this.clientId}:${this.clientSecret}`).toString('base64');
    
    const response = await this.http.post<UPSOAuthResponse>(
      `${this.baseUrl}/security/v1/oauth/token`,
      'grant_type=client_credentials',
      { 'Authorization': `Basic ${credentials}`, 'Content-Type': 'application/x-www-form-urlencoded' }
    );

    if (response.status !== 200) {
      throw new AuthenticationError('OAuth failed');
    }

    // Cache with 5min buffer
    this.cache = {
      token: response.data.access_token,
      expiresAt: Number(response.data.issued_at) + (Number(response.data.expires_in) * 1000) - 300000
    };

    return this.cache.token;
  }
}
