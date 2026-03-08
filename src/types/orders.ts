import type {
  PaymentMethod,
  OrderStatus,
  TransactionStatus,
  CaptureMode,
  CreditDebit,
  Balance,
} from './common';
import type { Customer } from './customers';

export interface TransactionInput {
  expiration_period?: string;
  currency?: string;
  amount?: number;
  description?: string;
  product_type?: string;
  payment_method: PaymentMethod;
  payment_method_brand?: string;
  payment_method_details?: Record<string, unknown>;
}

export interface ClientInfo {
  user_agent?: string;
  platform_name?: string;
  platform_version?: string;
  plugin_name?: string;
  plugin_version?: string;
}

export interface CreateOrderRequest {
  merchant_order_id: string;
  merchant_name?: string;
  capture_mode?: CaptureMode;
  currency: string;
  amount: number;
  description: string;
  payment_methods?: string[];
  transactions?: TransactionInput[];
  return_url?: string;
  webhook_url?: string;
  customer: Customer;
  client?: ClientInfo;
  extra?: Record<string, unknown>;
}

export interface PaymentMethodDetails {
  datetime_local?: string;
  attempt_3dsecure?: boolean;
  require_3dsecure?: boolean;
  setup_token?: string;
  vault_token?: string;
  cvc?: string;
  one_click_type?: 'first' | 'one-click';
  recurring_type?: 'first' | 'recurring';
  truncated_pan?: string;
  card_expiry?: string;
  cardholder_name?: string;
  response_code?: string;
  liability_shift?: boolean;
  first_authorised_transaction_id?: string;
  first_network_transaction_id?: string;
  retrieval_reference_number?: string;
  authorization_iso_response_code?: string;
  approval_code?: string;
  network_transaction_id?: string;
  [key: string]: unknown;
}

export interface Transaction {
  id: string;
  project_id: string;
  merchant_id: string;
  created: string;
  modified: string;
  completed?: string;
  expiration_period?: string;
  currency: string;
  amount: number;
  balance?: Balance;
  description?: string;
  product_type?: string;
  credit_debit?: CreditDebit;
  payment_method: PaymentMethod;
  payment_method_brand?: string;
  payment_method_details?: PaymentMethodDetails;
  payment_url?: string;
  status: TransactionStatus;
  is_capturable?: boolean;
  reason?: string;
  return_url?: string;
  webhook_url?: string;
  customer?: Customer;
  client?: ClientInfo;
  extra?: Record<string, unknown>;
}

export interface Order {
  id: string;
  project_id: string;
  merchant_id: string;
  merchant_order_id: string;
  merchant_name?: string;
  order_url?: string;
  created: string;
  modified: string;
  completed?: string;
  expiration_period?: string;
  capture_mode?: CaptureMode;
  currency: string;
  amount: number;
  description?: string;
  status: OrderStatus;
  flags?: string[];
  payment_methods?: string[];
  transactions?: Transaction[];
  customer?: Customer;
  client?: ClientInfo;
  extra?: Record<string, unknown>;

  // Refund/chargeback/reversal references
  refund_of_order_id?: string;
  refund_orders?: string[];
  refunded_amount?: number;
  chargeback_of_order_id?: string;
  chargeback_orders?: string[];
  reversal_of_order_id?: string;
  reversal_orders?: string[];
  related_order_id?: string;
  related_orders?: string[];
  related_payment_link_id?: string;
}
