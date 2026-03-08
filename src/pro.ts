import { HttpClient } from './client';
import { AccountsResource } from './resources/pro/accounts';
import { ReportsResource } from './resources/pro/reports';
import { TransfersResource } from './resources/pro/transfers';
import { VerificationsResource } from './resources/pro/verifications';

const PRO_BASE_URL = 'https://api.xpate.com';

export interface XpateProOptions {
  bearerToken: string;
  /** Override the base URL (e.g. for testing). */
  baseUrl?: string;
  /** Request timeout in milliseconds (default: 30000). */
  timeout?: number;
}

export class XpatePro {
  public readonly accounts: AccountsResource;
  public readonly reports: ReportsResource;
  public readonly transfers: TransfersResource;
  public readonly verifications: VerificationsResource;

  constructor(options: XpateProOptions) {
    const client = new HttpClient({
      baseUrl: options.baseUrl ?? PRO_BASE_URL,
      headers: { Authorization: `Bearer ${options.bearerToken}` },
      timeout: options.timeout,
    });

    this.accounts = new AccountsResource(client);
    this.reports = new ReportsResource(client);
    this.transfers = new TransfersResource(client);
    this.verifications = new VerificationsResource(client);
  }
}
