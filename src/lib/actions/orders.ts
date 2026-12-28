"use server";

import { revalidatePath } from "next/cache";
import { cookies } from "next/headers";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getArtistSession } from "@/lib/auth/artist";
import {
  clearIssue,
  getOrderById,
  getOrderByToken,
  markDelivered,
  openIssue,
  refundOrder,
  releaseOrder,
  shipOrder,
  startCheckout,
} from "@/lib/payments/orders";
import { canConfirmDelivery, canReportProblem, canWithdraw } from "@/lib/payments/rules";
import { paymentsEnabled } from "@/lib/payments/stripe";

export type BuyResult = { url: string } | { error: "reserved" | "unavailable" | "failed" };
export type OrderResult = { ok: boolean };

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;
const CHECKOUT_COOKIE = "artlyo_checkout";

/** Runs an order change. Every caller checks permissions inside `change`. */
async function run(change: () => Promise<unknown>): Promise<OrderResult> {
  if (!paymentsEnabled) return { ok: false };
  try {
    const ok = Boolean(await change());
    revalidatePath("/[locale]/order/[token]", "page");
    revalidatePath("/[locale]/account", "layout");
    revalidatePath("/[locale]/artwork/[slug]", "page");
    return { ok };
  } catch (error) {
    console.error("Could not change order:", error);
    return { ok: false };
  }
}

// ---------------------------------------------------------------------------
// Buyers. The secret token in the link is the permission.
// ---------------------------------------------------------------------------

export async function buyArtwork(
  artworkId: string,
  artworkSlug: string,
  locale: string,
): Promise<BuyResult> {
  if (!paymentsEnabled || !UUID.test(artworkId)) return { error: "unavailable" };
  try {
    const cookieStore = await cookies();
    const result = await startCheckout({
      artworkId,
      artworkSlug: String(artworkSlug).slice(0, 200),
      locale: hasLocale(routing.locales, locale) ? locale : routing.defaultLocale,
      previousToken: cookieStore.get(CHECKOUT_COOKIE)?.value,
    });
    if ("error" in result) return result;

    cookieStore.set(CHECKOUT_COOKIE, result.token, {
      httpOnly: true,
      sameSite: "lax",
      secure: process.env.NODE_ENV === "production",
      maxAge: 60 * 60,
      path: "/",
    });
    return { url: result.url };
  } catch (error) {
    console.error("Could not start checkout:", error);
    return { error: "failed" };
  }
}

export async function confirmDelivery(token: string) {
  return run(async () => {
    const order = await getOrderByToken(String(token));
    return order && canConfirmDelivery(order) && markDelivered(order.id);
  });
}

export async function reportProblem(token: string, message: string) {
  return run(async () => {
    const text = String(message).trim();
    const order = await getOrderByToken(String(token));
    return text && order && canReportProblem(order) && openIssue(order, "problem", text);
  });
}

export async function withdrawFromPurchase(token: string, message: string) {
  return run(async () => {
    const order = await getOrderByToken(String(token));
    return order && canWithdraw(order) && openIssue(order, "withdrawal", String(message).trim());
  });
}

// ---------------------------------------------------------------------------
// Artists
// ---------------------------------------------------------------------------

export async function markShipped(orderId: string, carrier: string, tracking: string) {
  return run(async () => {
    const session = await getArtistSession();
    if (!session || !UUID.test(orderId)) return null;
    return shipOrder(orderId, session.profile.id, {
      carrier: String(carrier).trim().slice(0, 60),
      tracking: String(tracking).trim().slice(0, 300),
    });
  });
}

// ---------------------------------------------------------------------------
// Admins
// ---------------------------------------------------------------------------

export type AdminOrderAction = "refund" | "pay" | "clear" | "delivered";

export async function manageOrder(orderId: string, action: AdminOrderAction) {
  return run(async () => {
    const session = await getArtistSession();
    if (!session?.isAdmin || !UUID.test(orderId)) return null;
    switch (action) {
      case "refund":
        return refundOrder(orderId);
      case "pay":
        return releaseOrder(orderId, { ignoreIssue: true });
      case "delivered": {
        const order = await getOrderById(orderId);
        return order && order.status === "shipped" && !order.delivered_at && markDelivered(orderId);
      }
      case "clear":
        return clearIssue(orderId);
      default:
        return null;
    }
  });
}
