import type { HttpClient } from '../client';
import type { AuthenticateTransactionRequest, AuthenticateTransactionResponse } from '../types/auth';
import type { CapturePartialRequest, CaptureResponse } from '../types/captures';
import type { VoidPartialRequest, VoidResponse } from '../types/voids';

export class TransactionsResource {
  constructor(
    private readonly apiClient: HttpClient,
    private readonly tokenClient: HttpClient,
  ) {}

  /**
   * Authenticate a transaction using a vault token.
   * If 3DS results are not provided, returns { redirect_url } for the customer to complete 3DS.
   * If external 3DS results are provided, returns the full order structure.
   */
  async authenticate(
    orderId: string,
    transactionId: string,
    data: AuthenticateTransactionRequest,
  ): Promise<AuthenticateTransactionResponse> {
    const path = `/v1/orders/${encodeURIComponent(orderId)}/transactions/${encodeURIComponent(transactionId)}/authenticate/`;
    return this.tokenClient.post<AuthenticateTransactionResponse>(path, data);
  }

  /** Void the full remaining authorized amount. Requires capture_mode: 'manual'. */
  async voidFull(orderId: string, transactionId: string): Promise<VoidResponse> {
    const path = `/v1/orders/${encodeURIComponent(orderId)}/transactions/${encodeURIComponent(transactionId)}/voids/`;
    return this.apiClient.post<VoidResponse>(path);
  }

  /** Void a partial amount of the authorization. Requires capture_mode: 'manual'. */
  async voidPartial(
    orderId: string,
    transactionId: string,
    data: VoidPartialRequest,
  ): Promise<VoidResponse> {
    const path = `/v1/orders/${encodeURIComponent(orderId)}/transactions/${encodeURIComponent(transactionId)}/voids/amount/`;
    return this.apiClient.post<VoidResponse>(path, data);
  }

  /** Capture the full remaining authorized amount. Requires capture_mode: 'manual'. */
  async captureFull(orderId: string, transactionId: string): Promise<CaptureResponse> {
    const path = `/v1/orders/${encodeURIComponent(orderId)}/transactions/${encodeURIComponent(transactionId)}/captures/`;
    return this.apiClient.post<CaptureResponse>(path);
  }

  /** Capture a partial amount of the authorization. Requires capture_mode: 'manual'. */
  async capturePartial(
    orderId: string,
    transactionId: string,
    data: CapturePartialRequest,
  ): Promise<CaptureResponse> {
    const path = `/v1/orders/${encodeURIComponent(orderId)}/transactions/${encodeURIComponent(transactionId)}/captures/amount/`;
    return this.apiClient.post<CaptureResponse>(path, data);
  }
}
