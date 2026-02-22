import { formatCents, summarizeOrdersByCustomer } from "./orderService";
import { sampleOrders } from "./sampleData";

const summaries = summarizeOrdersByCustomer(sampleOrders);

console.log("Customer summary report");
console.log("=======================");

for (const summary of summaries) {
  console.log(
    [
      `customer=${summary.customerId}`,
      `orders=${summary.orderCount}`,
      `gross=${formatCents(summary.grossRevenueCents)}`,
      `avg=${formatCents(summary.averageOrderValueCents)}`,
      `open=${summary.openOrderIds.join(",") || "-"}`,
    ].join(" | "),
  );
}
