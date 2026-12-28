import type { OrderRow } from "./types";

const WITHDRAWAL_MS = 14 * 86_400_000;

/**
 * EU law: 14 days from delivery, for purchases from a business. We don't know the delivery day,
 * so we count from its confirmation or the automatic payout, which are never earlier.
 */
export function canWithdraw(order: OrderRow, now = Date.now()) {
  if (order.seller_type !== "business" || order.issue === "withdrawal") return false;
  if (order.status === "paid" || order.status === "shipped") return true;
  return (
    order.status === "completed" &&
    order.completed_at !== null &&
    now < new Date(order.completed_at).getTime() + WITHDRAWAL_MS
  );
}

export function canReportProblem(order: OrderRow) {
  return (order.status === "paid" || order.status === "shipped") && order.issue === null;
}

export function canConfirmDelivery(order: OrderRow) {
  return order.status === "shipped" && order.issue === null;
}
