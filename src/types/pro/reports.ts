export type ReportStatus = 'pending' | 'completed' | 'failed';

export type ReportType =
  | 'settlement-statement'
  | 'settlement-transaction-list'
  | 'account-statement'
  | 'monthly-liquidity-statement';

export type ReportCurrency = 'GBP' | 'EUR' | 'USD';

export type ReportDateBy = 'order-date' | 'settlement-date';

export interface ReportParameters {
  dateFrom: string;
  dateTo: string;
  currency: ReportCurrency;
  dateBy?: ReportDateBy;
}

export interface Report {
  id: string;
  status: ReportStatus;
  reportType: ReportType;
  parameters: ReportParameters;
  mimeType?: string;
  fileName?: string;
  sizeBytes?: number;
  hash?: string;
  hashAlgorithm?: string;
  expiresAt?: string;
  createdAt: string;
}

export interface TriggerReportRequest {
  reportType: Exclude<ReportType, 'monthly-liquidity-statement'>;
  dateFrom: string;
  dateTo: string;
  currency: ReportCurrency;
  dateBy?: ReportDateBy;
}

export interface TriggerReportResponse {
  reportId: string;
}

export interface ListReportsParams {
  dateFrom: string;
  dateTo: string;
  currency: ReportCurrency;
  type?: ReportType;
  dateBy?: ReportDateBy;
  cursor?: string;
  limit?: number;
}

export interface ListReportsResponse {
  data: Report[];
  nextCursor?: string;
}
