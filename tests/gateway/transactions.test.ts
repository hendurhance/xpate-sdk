import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TransactionsResource } from '../../src/resources/transactions';
import type { HttpClient } from '../../src/client';

function createMockClient() {
  return {
    get: vi.fn(),
    post: vi.fn(),
  } as unknown as HttpClient;
}

describe('TransactionsResource', () => {
  let apiClient: ReturnType<typeof createMockClient>;
  let tokenClient: ReturnType<typeof createMockClient>;
  let transactions: TransactionsResource;

  beforeEach(() => {
    apiClient = createMockClient();
    tokenClient = createMockClient();
    transactions = new TransactionsResource(apiClient, tokenClient);
  });

  it('authenticates a transaction via token client', async () => {
    const authResponse = { redirect_url: '/pay/order/tx/authenticate-3ds/' };
    (tokenClient.post as ReturnType<typeof vi.fn>).mockResolvedValue(authResponse);

    const result = await transactions.authenticate('order-1', 'tx-1', {
      vault_token: 'vault-abc',
      cvc: '123',
    });

    expect(result).toEqual(authResponse);
    expect(tokenClient.post).toHaveBeenCalledWith(
      '/v1/orders/order-1/transactions/tx-1/authenticate/',
      { vault_token: 'vault-abc', cvc: '123' },
    );
    expect(apiClient.post).not.toHaveBeenCalled();
  });

  it('voids full amount via api client', async () => {
    const voidResponse = { id: 'void-order', status: 'completed' };
    (apiClient.post as ReturnType<typeof vi.fn>).mockResolvedValue(voidResponse);

    const result = await transactions.voidFull('order-1', 'tx-1');

    expect(result).toEqual(voidResponse);
    expect(apiClient.post).toHaveBeenCalledWith(
      '/v1/orders/order-1/transactions/tx-1/voids/',
    );
  });

  it('voids partial amount', async () => {
    const voidResponse = { id: 'void-order', amount: 500 };
    (apiClient.post as ReturnType<typeof vi.fn>).mockResolvedValue(voidResponse);

    const result = await transactions.voidPartial('order-1', 'tx-1', {
      amount: 500,
      description: 'Partial void',
    });

    expect(result).toEqual(voidResponse);
    expect(apiClient.post).toHaveBeenCalledWith(
      '/v1/orders/order-1/transactions/tx-1/voids/amount/',
      { amount: 500, description: 'Partial void' },
    );
  });

  it('captures full amount', async () => {
    const captureResponse = { id: 'capture-order', status: 'completed' };
    (apiClient.post as ReturnType<typeof vi.fn>).mockResolvedValue(captureResponse);

    const result = await transactions.captureFull('order-1', 'tx-1');

    expect(result).toEqual(captureResponse);
    expect(apiClient.post).toHaveBeenCalledWith(
      '/v1/orders/order-1/transactions/tx-1/captures/',
    );
  });

  it('captures partial amount', async () => {
    const captureResponse = { id: 'capture-order', amount: 250 };
    (apiClient.post as ReturnType<typeof vi.fn>).mockResolvedValue(captureResponse);

    const result = await transactions.capturePartial('order-1', 'tx-1', {
      amount: 250,
      description: 'Half capture',
    });

    expect(result).toEqual(captureResponse);
    expect(apiClient.post).toHaveBeenCalledWith(
      '/v1/orders/order-1/transactions/tx-1/captures/amount/',
      { amount: 250, description: 'Half capture' },
    );
  });
});
