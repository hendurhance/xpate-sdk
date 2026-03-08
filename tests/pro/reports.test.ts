import { describe, it, expect, vi, beforeEach } from 'vitest';
import { ReportsResource } from '../../src/resources/pro/reports';
import type { HttpClient } from '../../src/client';

function createMockClient() {
  return {
    get: vi.fn(),
    post: vi.fn(),
  } as unknown as HttpClient;
}

describe('ReportsResource', () => {
  let client: ReturnType<typeof createMockClient>;
  let reports: ReportsResource;

  beforeEach(() => {
    client = createMockClient();
    reports = new ReportsResource(client);
  });

  it('triggers a new report', async () => {
    const reportResponse = { data: { reportId: 'rpt-1' } };
    (client.post as ReturnType<typeof vi.fn>).mockResolvedValue(reportResponse);

    const result = await reports.trigger({
      reportType: 'account-statement',
      dateFrom: '2024-01-01',
      dateTo: '2024-01-31',
      currency: 'EUR',
    });

    expect(result).toEqual({ reportId: 'rpt-1' });
    expect(client.post).toHaveBeenCalledWith('/v1/reports', {
      reportType: 'account-statement',
      dateFrom: '2024-01-01',
      dateTo: '2024-01-31',
      currency: 'EUR',
    });
  });

  it('lists reports with query params', async () => {
    const listResponse = { data: [{ id: 'rpt-1' }], nextCursor: undefined };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(listResponse);

    const result = await reports.list({ dateFrom: '2024-01-01', dateTo: '2024-01-31', currency: 'EUR' });

    expect(result).toEqual(listResponse);
    expect(client.get).toHaveBeenCalledWith('/v1/reports', {
      dateFrom: '2024-01-01',
      dateTo: '2024-01-31',
      currency: 'EUR',
    });
  });

  it('gets a report by ID', async () => {
    const reportResponse = { data: { id: 'rpt-1', status: 'completed', reportType: 'account-statement', parameters: {}, createdAt: '2024-01-01' } };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(reportResponse);

    const result = await reports.get('rpt-1');

    expect(result).toEqual(reportResponse.data);
    expect(client.get).toHaveBeenCalledWith('/v1/reports/rpt-1');
  });

  it('gets a download URL for a report', async () => {
    const downloadResponse = { url: 'https://storage.xpate.com/rpt-1.csv' };
    (client.get as ReturnType<typeof vi.fn>).mockResolvedValue(downloadResponse);

    const result = await reports.getDownloadUrl('rpt-1');

    expect(result).toBe('https://storage.xpate.com/rpt-1.csv');
    expect(client.get).toHaveBeenCalledWith('/v1/reports/rpt-1/download');
  });
});
