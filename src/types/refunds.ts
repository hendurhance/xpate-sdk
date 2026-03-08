export interface OrderLineItem {
  merchant_order_line_id: string;
  quantity: number;
}

export interface CreateRefundRequest {
  amount?: number;
  description?: string;
  order_lines?: OrderLineItem[];
}
