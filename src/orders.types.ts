export interface OrderLine {
  sequence: number;
  productName: string;
  quantity: number;
}

export type OrderStatus = 'new' | 'in_production' | 'shipped' | 'cancelled';

export interface Order {
  id: number;
  number: string;
  customerName: string;
  amountTotal: number;
  createdAt: string;
  lines: OrderLine[];
  status: OrderStatus;
  productionStage?: string;
}
