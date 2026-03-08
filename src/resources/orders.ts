import type { HttpClient } from '../client';
import type { CreateOrderRequest, Order } from '../types/orders';

export class OrdersResource {
  constructor(private readonly client: HttpClient) {}

  async create(data: CreateOrderRequest): Promise<Order> {
    return this.client.post<Order>('/v1/orders/', data);
  }

  async get(id: string): Promise<Order> {
    return this.client.get<Order>(`/v1/orders/${encodeURIComponent(id)}`);
  }
}
