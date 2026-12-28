import type { OrderRow } from "./types";

const WITHDRAWAL_MS = 14 * 86_400_000;

/**
 * EU law: 14 days from delivery, for purchases from a business.
 * Before delivery is confirmed, the buyer can still withdraw.
 */
export function canWithdraw(order: OrderRow, now = Date.now()) {
  if (order.seller_type !== "business" || order.issue === "withdrawal") return false;
  if (order.status === "paid" || order.status === "shipped") return true;
  const start = order.delivered_at ?? order.completed_at;
  return order.status === "completed" && start !== null && now < new Date(start).getTime() + WITHDRAWAL_MS;
}

export function canReportProblem(order: OrderRow) {
  return (order.status === "paid" || order.status === "shipped") && order.issue === null;
}

export function canConfirmDelivery(order: OrderRow) {
  return order.status === "shipped" && order.issue === null && order.delivered_at === null;
}
