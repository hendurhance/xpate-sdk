import type { HttpClient } from '../client';
import type { CreateRefundRequest } from '../types/refunds';
import type { Order } from '../types/orders';

export class RefundsResource {
  constructor(private readonly client: HttpClient) {}

  async create(orderId: string, data: CreateRefundRequest): Promise<Order> {
    return this.client.post<Order>(
      `/v1/orders/${encodeURIComponent(orderId)}/refunds`,
      data,
    );
  }

  async list(orderId: string): Promise<Order[]> {
    return this.client.get<Order[]>(
      `/v1/orders/${encodeURIComponent(orderId)}/refunds`,
    );
  }
}
