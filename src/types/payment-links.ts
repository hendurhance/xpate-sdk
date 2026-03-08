export type PaymentLinkStatus =
  | 'new'
  | 'processing'
  | 'completed'
  | 'expired'
  | 'all_unsuccessful';

export interface CreatePaymentLinkRequest {
  merchant_order_id: string;
  amount: number;
  currency: string;
  description?: string;
  expiration_period?: string;
  payment_methods?: string[];
}

export interface PaymentLinkOrders {
  new?: string[];
  processing?: string[];
  completed?: string[];
  expired?: string[];
  cancelled?: string[];
  error?: string[];
}

export interface PaymentLink {
  id: string;
  merchant_order_id: string;
  merchant_id?: string;
  project_id?: string;
  description?: string;
  amount: number;
  currency: string;
  expiration_period?: string;
  payment_url?: string;
  payment_methods?: string[];
  created: string;
  modified?: string;
  completed?: string;
  completed_order_id?: string;
  status: PaymentLinkStatus;
  reason?: string;
  orders?: PaymentLinkOrders;
}
