import { describe, it, expect, vi, beforeEach } from 'vitest';
import { OrdersResource } from '../../src/resources/orders';
import type { HttpClient } from '../../src/client';

function createMockClient() {
  return {
    get: vi.fn(),
    post: vi.fn(),
  } as unknown as HttpClient;
}

describe('OrdersResource', () => {
  let client: ReturnType<typeof createMockClient>;
  let orders: OrdersResource;

  beforeEach(() => {
    client = createMockClient();
    orders = new OrdersResource(client);
  });

  it('creates an order', async () => {
    const orderResponse = {
      id: 'order-123',
      status: 'new',
      amount: 995,
      currency: 'EUR',
    };
    (client.post as ReturnType<typeof vi.fn>).mockResolvedValue(orderResponse);

    const result = await orders.create({
      currency: 'EUR',
      amount: 995,
      description: 'Test order',
      merchant_order_id: 'TEST001',
      customer: {
        merchant_customer_id: '123',
        email_address: 'user@example.com',
        first_name: 'John',
        last_name: 'Smith',
        address_type: 'billing',
        address: '100 Main st',
        postal_code: '98102',
        country: 'GB',
        phone_numbers: ['+4412344566788'],
        ip_address: '192.168.0.1',
      },
    });

    expect(result).toEqual(orderResponse);
    expect(client.post).toHaveBeenCalledWith('/v1/orders/', expect.objectContaining({
      currency: 'EUR',
      amount: 995,
    }));
  });

  it('gets an order by ID', async () => {
    const orderResponse = { id: 'abc-123', status: 'completed' };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(orderResponse);

    const result = await orders.get('abc-123');

    expect(result).toEqual(orderResponse);
    expect(client.get).toHaveBeenCalledWith('/v1/orders/abc-123');
  });

  it('encodes special characters in order ID', async () => {
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue({});

    await orders.get('id/with/slashes');

    expect(client.get).toHaveBeenCalledWith('/v1/orders/id%2Fwith%2Fslashes');
  });
});
