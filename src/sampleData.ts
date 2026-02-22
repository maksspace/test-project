import { Order } from "./types";

export const sampleOrders: Order[] = [
  {
    id: "o-1001",
    customerId: "cust-1",
    status: "pending",
    createdAtIso: "2026-01-10T08:32:00.000Z",
    items: [
      { sku: "book-ts", quantity: 1, unitPriceCents: 2499 },
      { sku: "sticker-pack", quantity: 2, unitPriceCents: 399 },
    ],
  },
  {
    id: "o-1002",
    customerId: "cust-2",
    status: "paid",
    createdAtIso: "2026-01-11T10:00:00.000Z",
    items: [{ sku: "course-pro", quantity: 1, unitPriceCents: 12900 }],
  },
  {
    id: "o-1003",
    customerId: "cust-1",
    status: "shipped",
    createdAtIso: "2026-01-12T14:15:00.000Z",
    items: [{ sku: "keyboard", quantity: 1, unitPriceCents: 8900 }],
  },
  {
    id: "o-1004",
    customerId: "cust-3",
    status: "cancelled",
    createdAtIso: "2026-01-13T09:45:00.000Z",
    items: [{ sku: "mouse", quantity: 1, unitPriceCents: 3900 }],
  },
  {
    id: "o-1005",
    customerId: "cust-2",
    status: "pending",
    createdAtIso: "2026-01-14T16:20:00.000Z",
    items: [{ sku: "monitor", quantity: 1, unitPriceCents: 19900 }],
  },
];
