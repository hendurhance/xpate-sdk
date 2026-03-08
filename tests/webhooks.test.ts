import { describe, it, expect } from 'vitest';
import { parseWebhookEvent } from '../src/webhooks';

describe('parseWebhookEvent', () => {
  it('parses a valid webhook event', () => {
    const body = {
      event: 'status_changed',
      order_id: 'order-123',
      project_id: 'proj-456',
    };

    const event = parseWebhookEvent(body);

    expect(event).toEqual({
      event: 'status_changed',
      order_id: 'order-123',
      project_id: 'proj-456',
    });
  });

  it('throws on invalid event type', () => {
    const body = {
      event: 'unknown_event',
      order_id: 'order-123',
      project_id: 'proj-456',
    };

    expect(() => parseWebhookEvent(body)).toThrow();
  });

  it('throws on missing order_id', () => {
    const body = {
      event: 'status_changed',
      project_id: 'proj-456',
    };

    expect(() => parseWebhookEvent(body)).toThrow();
  });

  it('throws on missing project_id', () => {
    const body = {
      event: 'status_changed',
      order_id: 'order-123',
    };

    expect(() => parseWebhookEvent(body)).toThrow();
  });

  it('throws on non-object input', () => {
    expect(() => parseWebhookEvent('not an object' as any)).toThrow();
  });
});
