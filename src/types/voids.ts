export interface VoidPartialRequest {
  amount: number;
  description?: string;
}

export interface VoidTransactionEvent {
  event: string;
  id: string;
  noticed: string;
  occurred: string;
  source: string;
  amount?: number;
  currency?: string;
}

export interface VoidTransaction {
  id: string;
  project_id: string;
  merchant_id: string;
  order_id: string;
  created: string;
  modified: string;
  completed?: string;
  expiration_period?: string;
  finalized?: string;
  currency: string;
  amount: number;
  balance?: string;
  channel?: string;
  description?: string;
  credit_debit?: string;
  payment_method: string;
  payment_method_brand?: string;
  payment_method_details?: Record<string, unknown>;
  status: string;
  status_verification?: string;
  is_capturable?: boolean;
  transaction_type?: string;
  void_of_transaction_id?: string;
  void_id?: string;
  original_transaction_created?: string;
  outcomes?: Record<string, unknown>;
  processing?: Record<string, unknown>;
  response_code?: string;
  response_code_description?: string;
  events?: VoidTransactionEvent[];
}

export interface VoidResponse {
  id: string;
  project_id: string;
  merchant_id: string;
  merchant_order_id: string;
  created: string;
  modified: string;
  completed?: string;
  expiration_period?: string;
  last_transaction_added?: string;
  currency: string;
  amount: number;
  description?: string;
  status: string;
  flags?: string[];
  void_of_order_id?: string;
  customer?: { country?: string; [key: string]: unknown };
  transactions?: VoidTransaction[];
}
