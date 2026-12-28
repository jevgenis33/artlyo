import { releaseDueOrders } from "@/lib/payments/orders";
import { paymentsEnabled } from "@/lib/payments/stripe";

export const maxDuration = 300;

/** Vercel calls this once a day (see vercel.json) and proves it with CRON_SECRET. */
export async function GET(request: Request) {
  const secret = process.env.CRON_SECRET;
  if (!secret || request.headers.get("authorization") !== `Bearer ${secret}`) {
    return new Response("Unauthorized", { status: 401 });
  }
  if (!paymentsEnabled) return Response.json({ skipped: "Payments are off" });
  return Response.json(await releaseDueOrders());
}
