import type { HttpClient } from '../client';
import type { SupportedCurrenciesResponse } from '../types/currencies';

export class CurrenciesResource {
  constructor(private readonly client: HttpClient) {}

  async list(): Promise<SupportedCurrenciesResponse> {
    return this.client.get<SupportedCurrenciesResponse>(
      '/v1/merchants/self/projects/self/currencies',
    );
  }
}
