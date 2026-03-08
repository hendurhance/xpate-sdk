export interface CapturePartialRequest {
  amount: number;
  description?: string;
}

export interface CaptureTransactionEvent {
  event: string;
  id: string;
  noticed: string;
  occurred: string;
  source: string;
  amount?: number;
  currency?: string;
}

export interface CaptureTransaction {
  id: string;
  project_id: string;
  merchant_id: string;
  order_id: string;
  created: string;
  modified: string;
  completed?: string;
  expiration_period?: string;
  currency: string;
  amount: number;
  balance?: string;
  channel?: string;
  description?: string;
  credit_debit?: string;
  payment_method: string;
  payment_method_brand?: string;
  payment_method_details?: Record<string, unknown>;
  payment_url?: string;
  status: string;
  status_verification?: string;
  is_capturable?: boolean;
  transaction_type?: string;
  capture_of_transaction_id?: string;
  capture_id?: string;
  original_transaction_created?: string;
  outcomes?: Record<string, unknown>;
  processing?: Record<string, unknown>;
  events?: CaptureTransactionEvent[];
}

export interface CaptureResponse {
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
  capture_of_order_id?: string;
  customer?: { country?: string; [key: string]: unknown };
  transactions?: CaptureTransaction[];
}
