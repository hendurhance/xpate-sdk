import type { HttpClient } from '../../client';
import type {
  Transfer,
  CreateTransferRequest,
  CreateTransferResponse,
  ListTransfersParams,
  ListTransfersResponse,
} from '../../types/pro/transfers';

export class TransfersResource {
  constructor(private readonly client: HttpClient) {}

  async create(accountId: string, data: CreateTransferRequest): Promise<CreateTransferResponse> {
    const response = await this.client.post<{ data: CreateTransferResponse }>(
      `/v1/accounts/${encodeURIComponent(accountId)}/transfers`,
      data,
    );
    return response.data;
  }

  async list(accountId: string, params: ListTransfersParams): Promise<ListTransfersResponse> {
    const query: Record<string, string> = {
      dateFrom: params.dateFrom,
      dateTo: params.dateTo,
    };
    if (params.status) query.status = params.status;
    if (params.clientReference) query.clientReference = params.clientReference;
    if (params.cursor) query.cursor = params.cursor;
    if (params.limit !== undefined) query.limit = String(params.limit);

    return this.client.get<ListTransfersResponse>(
      `/v1/accounts/${encodeURIComponent(accountId)}/transfers`,
      query,
    );
  }

  async get(accountId: string, transferId: string): Promise<Transfer> {
    const response = await this.client.get<{ data: Transfer }>(
      `/v1/accounts/${encodeURIComponent(accountId)}/transfers/${encodeURIComponent(transferId)}`,
    );
    return response.data;
  }
}
