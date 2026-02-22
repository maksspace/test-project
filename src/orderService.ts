import { CustomerSummary, Order } from "./types";

const REVENUE_STATUSES = new Set(["paid", "shipped"]);

export function calculateOrderTotalCents(order: Order): number {
  return order.items.reduce((sum, item) => sum + item.quantity * item.unitPriceCents, 0);
}

export function summarizeOrdersByCustomer(orders: Order[]): CustomerSummary[] {
  const summaryByCustomer = new Map<string, CustomerSummary>();

  for (const order of orders) {
    const existingSummary = summaryByCustomer.get(order.customerId) ?? {
      customerId: order.customerId,
      orderCount: 0,
      grossRevenueCents: 0,
      averageOrderValueCents: 0,
      openOrderIds: [],
    };

    existingSummary.orderCount += 1;

    if (REVENUE_STATUSES.has(order.status)) {
      existingSummary.grossRevenueCents += calculateOrderTotalCents(order);
    }

    if (order.status === "pending") {
      existingSummary.openOrderIds.push(order.id);
    }

    summaryByCustomer.set(order.customerId, existingSummary);
  }

  const summaries = Array.from(summaryByCustomer.values());
  for (const summary of summaries) {
    summary.averageOrderValueCents = summary.orderCount
      ? Math.round(summary.grossRevenueCents / summary.orderCount)
      : 0;
    summary.openOrderIds.sort();
  }

  return summaries.sort((a, b) => a.customerId.localeCompare(b.customerId));
}

export function formatCents(cents: number): string {
  return `$${(cents / 100).toFixed(2)}`;
}
