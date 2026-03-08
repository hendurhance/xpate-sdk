export interface WebhookEvent {
  event: 'status_changed';
  project_id: string;
  order_id: string;
}
