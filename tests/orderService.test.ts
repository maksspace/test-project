import { describe, expect, it } from "vitest";
import { calculateOrderTotalCents, summarizeOrdersByCustomer } from "../src/orderService";
import { Order } from "../src/types";

describe("calculateOrderTotalCents", () => {
  it("sums all line items", () => {
    const order: Order = {
      id: "o-1",
      customerId: "c-1",
      status: "paid",
      createdAtIso: "2026-01-01T00:00:00.000Z",
      items: [
        { sku: "a", quantity: 2, unitPriceCents: 100 },
        { sku: "b", quantity: 1, unitPriceCents: 350 },
      ],
    };

    expect(calculateOrderTotalCents(order)).toBe(550);
  });
});

describe("summarizeOrdersByCustomer", () => {
  it("groups orders and counts pending orders as open", () => {
    const orders: Order[] = [
      {
        id: "o-1",
        customerId: "c-1",
        status: "pending",
        createdAtIso: "2026-01-01T00:00:00.000Z",
        items: [{ sku: "a", quantity: 1, unitPriceCents: 200 }],
      },
      {
        id: "o-2",
        customerId: "c-1",
        status: "paid",
        createdAtIso: "2026-01-02T00:00:00.000Z",
        items: [{ sku: "b", quantity: 1, unitPriceCents: 300 }],
      },
      {
        id: "o-3",
        customerId: "c-2",
        status: "cancelled",
        createdAtIso: "2026-01-03T00:00:00.000Z",
        items: [{ sku: "c", quantity: 1, unitPriceCents: 400 }],
      },
    ];

    const summary = summarizeOrdersByCustomer(orders);

    expect(summary).toEqual([
      {
        customerId: "c-1",
        orderCount: 2,
        grossRevenueCents: 300,
        averageOrderValueCents: 150,
        openOrderIds: ["o-1"],
      },
      {
        customerId: "c-2",
        orderCount: 1,
        grossRevenueCents: 0,
        averageOrderValueCents: 0,
        openOrderIds: [],
      },
    ]);
  });
});
