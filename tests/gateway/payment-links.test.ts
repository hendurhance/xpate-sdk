import { describe, it, expect, vi, beforeEach } from 'vitest';
import { PaymentLinksResource } from '../../src/resources/payment-links';
import type { HttpClient } from '../../src/client';

function createMockClient() {
  return {
    get: vi.fn(),
    post: vi.fn(),
  } as unknown as HttpClient;
}

describe('PaymentLinksResource', () => {
  let client: ReturnType<typeof createMockClient>;
  let paymentLinks: PaymentLinksResource;

  beforeEach(() => {
    client = createMockClient();
    paymentLinks = new PaymentLinksResource(client);
  });

  it('creates a payment link', async () => {
    const linkResponse = { id: 'link-1', url: 'https://pay.xpate.com/link-1', status: 'active' };
    (client.post as ReturnType<typeof vi.fn>).mockResolvedValue(linkResponse);

    const result = await paymentLinks.create({
      amount: 5000,
      currency: 'EUR',
      description: 'Invoice #42',
    } as any);

    expect(result).toEqual(linkResponse);
    expect(client.post).toHaveBeenCalledWith('/v1/paymentlinks', {
      amount: 5000,
      currency: 'EUR',
      description: 'Invoice #42',
    });
  });

  it('gets a payment link by ID', async () => {
    const linkResponse = { id: 'link-abc', status: 'active' };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(linkResponse);

    const result = await paymentLinks.get('link-abc');

    expect(result).toEqual(linkResponse);
    expect(client.get).toHaveBeenCalledWith('/v1/paymentlinks/link-abc');
  });
});
