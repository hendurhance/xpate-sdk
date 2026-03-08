import type { Order } from './orders';

export interface AuthenticateTransactionRequest {
  vault_token: string;
  cvc?: string;
  // External 3DS fields
  cavv?: string;
  '3ds_version'?: string;
  '3ds_method_used'?: string;
  ds_transaction_id?: string;
}

export interface AuthenticateTransactionRedirectResponse {
  redirect_url: string;
}

/**
 * When 3DS results are provided (external 3DS), the full order is returned.
 * When not provided, a redirect_url is returned for the customer to complete 3DS.
 */
export type AuthenticateTransactionResponse =
  | AuthenticateTransactionRedirectResponse
  | Order;
