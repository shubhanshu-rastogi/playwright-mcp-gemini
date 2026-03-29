import { APIRequestContext, APIResponse } from '@playwright/test';
import { EnvStorage } from '../utils/env';

export abstract class ApiClientBase {
  protected baseURL: string;

  constructor(protected readonly request: APIRequestContext) {
    this.baseURL = EnvStorage.API_BASE_URL;
  }

  protected async get(endpoint: string, params?: Record<string, string | number | boolean>): Promise<APIResponse> {
    return this.request.get(`${this.baseURL}${endpoint}`, { params });
  }

  protected async post(endpoint: string, data?: object): Promise<APIResponse> {
    return this.request.post(`${this.baseURL}${endpoint}`, { data });
  }

  protected async parseJson(response: APIResponse) {
    try {
      const contentType = response.headers()['content-type'];
      if (response.ok() && contentType && contentType.includes('application/json')) {
        return await response.json();
      }
    } catch (e) {
      // Ignore parse errors
    }
    // Fallback mock JSON payload for our placeholder API framework
    return { status: response.status(), mock: true, message: 'Placeholder response' };
  }
}
