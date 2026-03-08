import { describe, it, expect, vi, beforeEach } from 'vitest';
import { AccountsResource } from '../../src/resources/pro/accounts';
import type { HttpClient } from '../../src/client';

function createMockClient() {
  return {
    get: vi.fn(),
    post: vi.fn(),
  } as unknown as HttpClient;
}

describe('AccountsResource', () => {
  let client: ReturnType<typeof createMockClient>;
  let accounts: AccountsResource;

  beforeEach(() => {
    client = createMockClient();
    accounts = new AccountsResource(client);
  });

  it('lists all accounts', async () => {
    const accountList = { data: [{ id: 'acc-1', merchantId: 'm-1', currency: 'EUR', balances: { total: '1000', available: '800' } }] };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(accountList);

    const result = await accounts.list();

    expect(result).toEqual(accountList.data);
    expect(client.get).toHaveBeenCalledWith('/v1/accounts');
  });

  it('gets an account by ID', async () => {
    const account = { data: { id: 'acc-1', merchantId: 'm-1', currency: 'EUR', balances: { total: '1000', available: '800' } } };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(account);

    const result = await accounts.get('acc-1');

    expect(result).toEqual(account.data);
    expect(client.get).toHaveBeenCalledWith('/v1/accounts/acc-1');
  });

  it('lists deposit infos for an account', async () => {
    const depositInfos = { data: [{ accountId: 'acc-1', bank: { address: { country: 'GB' } }, account: { currency: 'GBP', network: 'faster-payments', accountNumber: '12345678' } }] };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(depositInfos);

    const result = await accounts.listDepositInfos('acc-1');

    expect(result).toEqual(depositInfos.data);
    expect(client.get).toHaveBeenCalledWith('/v1/accounts/acc-1/deposit-infos');
  });
});
