export type OrderStatus = "pending" | "paid" | "shipped" | "cancelled";

export interface LineItem {
  sku: string;
  quantity: number;
  unitPriceCents: number;
}

export interface Order {
  id: string;
  customerId: string;
  status: OrderStatus;
  items: LineItem[];
  createdAtIso: string;
}

export interface CustomerSummary {
  customerId: string;
  orderCount: number;
  grossRevenueCents: number;
  averageOrderValueCents: number;
  openOrderIds: string[];
}
