import type { HttpClient } from '../../client';
import type { VerifyPayeeRequest, VerifyPayeeResponse } from '../../types/pro/verifications';

export class VerificationsResource {
  constructor(private readonly client: HttpClient) {}

  async verifyPayee(data: VerifyPayeeRequest): Promise<VerifyPayeeResponse> {
    const response = await this.client.post<{ data: VerifyPayeeResponse }>('/v1/verifications/payee', data);
    return response.data;
  }
}
