import type { HttpClient } from '../../client';
import type {
  Report,
  TriggerReportRequest,
  TriggerReportResponse,
  ListReportsParams,
  ListReportsResponse,
} from '../../types/pro/reports';

export class ReportsResource {
  constructor(private readonly client: HttpClient) {}

  async trigger(data: TriggerReportRequest): Promise<TriggerReportResponse> {
    const response = await this.client.post<{ data: TriggerReportResponse }>('/v1/reports', data);
    return response.data;
  }

  async list(params: ListReportsParams): Promise<ListReportsResponse> {
    const query: Record<string, string> = {
      dateFrom: params.dateFrom,
      dateTo: params.dateTo,
      currency: params.currency,
    };
    if (params.type) query.type = params.type;
    if (params.dateBy) query.dateBy = params.dateBy;
    if (params.cursor) query.cursor = params.cursor;
    if (params.limit !== undefined) query.limit = String(params.limit);

    return this.client.get<ListReportsResponse>('/v1/reports', query);
  }

  async get(reportId: string): Promise<Report> {
    const response = await this.client.get<{ data: Report }>(
      `/v1/reports/${encodeURIComponent(reportId)}`,
    );
    return response.data;
  }

  async getDownloadUrl(reportId: string): Promise<string> {
    const response = await this.client.get<{ url: string }>(
      `/v1/reports/${encodeURIComponent(reportId)}/download`,
    );
    return response.url;
  }
}
