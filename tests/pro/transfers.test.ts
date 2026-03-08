import { describe, it, expect, vi, beforeEach } from 'vitest';
import { TransfersResource } from '../../src/resources/pro/transfers';
import type { HttpClient } from '../../src/client';

function createMockClient() {
  return {
    get: vi.fn(),
    post: vi.fn(),
  } as unknown as HttpClient;
}

describe('TransfersResource', () => {
  let client: ReturnType<typeof createMockClient>;
  let transfers: TransfersResource;

  beforeEach(() => {
    client = createMockClient();
    transfers = new TransfersResource(client);
  });

  it('creates a transfer', async () => {
    const transferResponse = { data: { transferId: 'txf-1', clientReference: 'INV-001', creationDate: '2024-01-15' } };
    (client.post as ReturnType<typeof vi.fn>).mockResolvedValue(transferResponse);

    const result = await transfers.create('acc-1', {
      clientReference: 'INV-001',
      amount: '100.00',
      currency: 'EUR',
      network: 'sepa',
      beneficiary: { tokenId: 'tok-123' },
    });

    expect(result).toEqual({ transferId: 'txf-1', clientReference: 'INV-001', creationDate: '2024-01-15' });
    expect(client.post).toHaveBeenCalledWith('/v1/accounts/acc-1/transfers', {
      clientReference: 'INV-001',
      amount: '100.00',
      currency: 'EUR',
      network: 'sepa',
      beneficiary: { tokenId: 'tok-123' },
    });
  });

  it('lists transfers with query params', async () => {
    const listResponse = { data: { transfers: [{ transferId: 'txf-1' }] } };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(listResponse);

    const result = await transfers.list('acc-1', { dateFrom: '2024-01-01', dateTo: '2024-01-31' });

    expect(result).toEqual(listResponse);
    expect(client.get).toHaveBeenCalledWith('/v1/accounts/acc-1/transfers', {
      dateFrom: '2024-01-01',
      dateTo: '2024-01-31',
    });
  });

  it('gets a single transfer', async () => {
    const transferResponse = { data: { transferId: 'txf-1', amount: '5000' } };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(transferResponse);

    const result = await transfers.get('acc-1', 'txf-1');

    expect(result).toEqual({ transferId: 'txf-1', amount: '5000' });
    expect(client.get).toHaveBeenCalledWith('/v1/accounts/acc-1/transfers/txf-1');
  });
});
