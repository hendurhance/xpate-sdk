import type { WebhookEvent } from './types/webhooks';

/**
 * Parses and validates an incoming xpate webhook event payload.
 *
 * @param body - The raw request body (parsed JSON object).
 * @returns A validated WebhookEvent.
 * @throws {Error} If the payload is not a valid webhook event.
 */
export function parseWebhookEvent(body: unknown): WebhookEvent {
  if (typeof body !== 'object' || body === null) {
    throw new Error('Invalid webhook payload: expected an object');
  }

  const payload = body as Record<string, unknown>;

  if (payload.event !== 'status_changed') {
    throw new Error(
      `Invalid webhook event type: expected "status_changed", got "${String(payload.event)}"`,
    );
  }

  if (typeof payload.order_id !== 'string' || !payload.order_id) {
    throw new Error('Invalid webhook payload: missing or invalid "order_id"');
  }

  if (typeof payload.project_id !== 'string' || !payload.project_id) {
    throw new Error('Invalid webhook payload: missing or invalid "project_id"');
  }

  return {
    event: 'status_changed',
    order_id: payload.order_id,
    project_id: payload.project_id,
  };
}
