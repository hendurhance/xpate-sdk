import type { HttpClient } from '../client';
import type { CreateVaultTokenRequest, VaultTokenResponse } from '../types/cards';

export class CardsResource {
  constructor(private readonly client: HttpClient) {}

  async createVaultToken(data: CreateVaultTokenRequest): Promise<VaultTokenResponse> {
    return this.client.post<VaultTokenResponse>('/v1/cards/', data);
  }
}
