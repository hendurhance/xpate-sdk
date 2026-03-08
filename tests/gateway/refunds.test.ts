import { describe, it, expect, vi, beforeEach } from 'vitest';
import { RefundsResource } from '../../src/resources/refunds';
import type { HttpClient } from '../../src/client';

function createMockClient() {
  return {
    get: vi.fn(),
    post: vi.fn(),
  } as unknown as HttpClient;
}

describe('RefundsResource', () => {
  let client: ReturnType<typeof createMockClient>;
  let refunds: RefundsResource;

  beforeEach(() => {
    client = createMockClient();
    refunds = new RefundsResource(client);
  });

  it('creates a refund for an order', async () => {
    const refundResponse = { id: 'refund-1', status: 'processing' };
    (client.post as ReturnType<typeof vi.fn>).mockResolvedValue(refundResponse);

    const result = await refunds.create('order-123', {
      amount: 1000,
      description: 'Customer return',
    });

    expect(result).toEqual(refundResponse);
    expect(client.post).toHaveBeenCalledWith('/v1/orders/order-123/refunds', {
      amount: 1000,
      description: 'Customer return',
    });
  });

  it('lists refunds for an order', async () => {
    const refundList = [{ id: 'refund-1' }, { id: 'refund-2' }];
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(refundList);

    const result = await refunds.list('order-456');

    expect(result).toEqual(refundList);
    expect(client.get).toHaveBeenCalledWith('/v1/orders/order-456/refunds');
  });
});
