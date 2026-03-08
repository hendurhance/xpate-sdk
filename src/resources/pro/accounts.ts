import type { HttpClient } from '../../client';
import type { Account, DepositInfo } from '../../types/pro/accounts';

export class AccountsResource {
  constructor(private readonly client: HttpClient) {}

  async list(): Promise<Account[]> {
    const response = await this.client.get<{ data: Account[] }>('/v1/accounts');
    return response.data;
  }

  async get(accountId: string): Promise<Account> {
    const response = await this.client.get<{ data: Account }>(
      `/v1/accounts/${encodeURIComponent(accountId)}`,
    );
    return response.data;
  }

  async listDepositInfos(accountId: string): Promise<DepositInfo[]> {
    const response = await this.client.get<{ data: DepositInfo[] }>(
      `/v1/accounts/${encodeURIComponent(accountId)}/deposit-infos`,
    );
    return response.data;
  }
}
