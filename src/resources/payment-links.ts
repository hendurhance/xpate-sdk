import type { HttpClient } from '../client';
import type { CreatePaymentLinkRequest, PaymentLink } from '../types/payment-links';

export class PaymentLinksResource {
  constructor(private readonly client: HttpClient) {}

  async create(data: CreatePaymentLinkRequest): Promise<PaymentLink> {
    return this.client.post<PaymentLink>('/v1/paymentlinks', data);
  }

  async get(id: string): Promise<PaymentLink> {
    return this.client.get<PaymentLink>(`/v1/paymentlinks/${encodeURIComponent(id)}`);
  }
}
