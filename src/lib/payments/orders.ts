import "server-only";
import Stripe from "stripe";
import { mediaUrl } from "@/lib/supabase/config";
import { getServiceClient } from "@/lib/supabase/service";
import {
  AUTO_RELEASE_DAYS,
  BUYER_COUNTRIES,
  COMMISSION_PERCENT,
  PAYMENT_METHODS,
} from "./config";
import { notifyAdmin, notifyArtist, notifyBuyer } from "./notifications";
import { orderNumber } from "./format";
import {
  checkStripeAccount,
  getSellerAccount,
  refreshSellerAccount,
  stripeLocale,
} from "./sellers";
import { getStripe, isLiveMode, siteUrl } from "./stripe";
import type { OrderIssue, OrderRow, OrderStatus } from "./types";

/** A claimed order that never finished, for example because the server stopped halfway. */
const STUCK_AFTER_MINUTES = 10;

async function findOrder(
  column: "id" | "token" | "stripe_session_id" | "charge_id" | "payment_intent_id",
  value: string,
) {
  const { data, error } = await getServiceClient()
    .from("orders")
    .select("*")
    .eq(column, value)
    .eq("livemode", isLiveMode)
    .maybeSingle();
  if (error) throw new Error(`Could not load order: ${error.message}`);
  return data as OrderRow | null;
}

export async function getOrderByToken(token: string) {
  return /^[0-9a-f]{64}$/.test(token) ? findOrder("token", token) : null;
}

export const getOrderById = (id: string) => findOrder("id", id);

/** Updates the order only if its status is still the expected one. Returns null otherwise. */
async function changeOrder(
  id: string,
  expected: OrderStatus | OrderStatus[],
  values: Partial<OrderRow>,
  options: { withoutIssue?: boolean } = {},
) {
  let query = getServiceClient()
    .from("orders")
    .update({ ...values, updated_at: new Date().toISOString() })
    .eq("id", id)
    .in("status", [expected].flat());
  if (options.withoutIssue) query = query.is("issue", null);
  const { data, error } = await query.select("*").maybeSingle();
  if (error) throw new Error(`Could not update order: ${error.message}`);
  return data as OrderRow | null;
}

// ---------------------------------------------------------------------------
// Buying
// ---------------------------------------------------------------------------

export type CheckoutResult =
  | { url: string; token: string }
  | { error: "reserved" | "unavailable" };

export async function startCheckout(options: {
  artworkId: string;
  artworkSlug: string;
  locale: string;
  /** Order this browser started earlier, so going back and clicking again continues it. */
  previousToken?: string;
}): Promise<CheckoutResult> {
  const { artworkId, artworkSlug, locale } = options;
  const db = getServiceClient();
  const stripe = getStripe();

  const { data: work } = await db
    .from("artworks")
    .select("artist_id, image_path")
    .eq("id", artworkId)
    .maybeSingle();
  const account = work && (await getSellerAccount(work.artist_id));
  if (!account || !(await refreshSellerAccount(account)).ready) return { error: "unavailable" };

  const { data, error } = await db.rpc("reserve_artwork", {
    p_artwork_id: artworkId,
    p_livemode: isLiveMode,
    p_commission_percent: COMMISSION_PERCENT,
    p_locale: locale,
  });
  if (error) {
    if (error.message.includes("ARTWORK_RESERVED")) {
      const url = await resumeCheckout(artworkId, options.previousToken);
      return url ? { url, token: options.previousToken! } : { error: "reserved" };
    }
    if (error.message.includes("ARTWORK_UNAVAILABLE")) return { error: "unavailable" };
    throw new Error(`Could not reserve artwork: ${error.message}`);
  }
  const order = data as OrderRow;

  try {
    const session = await stripe.checkout.sessions.create(
      {
        mode: "payment",
        locale: stripeLocale(locale),
        client_reference_id: order.id,
        metadata: { order_id: order.id },
        allowed_payment_method_types: [...PAYMENT_METHODS],
        adaptive_pricing: { enabled: false },
        line_items: [
          {
            quantity: 1,
            price_data: {
              currency: "eur",
              unit_amount: order.item_amount,
              product_data: {
                name: order.artwork_title,
                description: order.artist_name,
                images: [mediaUrl(work.image_path)],
              },
            },
          },
        ],
        shipping_address_collection: { allowed_countries: [...BUYER_COUNTRIES] },
        shipping_options: [
          {
            shipping_rate_data: {
              type: "fixed_amount",
              display_name: "Artlyo",
              fixed_amount: { amount: order.shipping_amount, currency: "eur" },
            },
          },
        ],
        phone_number_collection: { enabled: true },
        payment_intent_data: {
          transfer_group: order.id,
          description: `${orderNumber(order.number)} ${order.artwork_title}`,
          metadata: { order_id: order.id },
        },
        expires_at: Math.floor(new Date(order.expires_at).getTime() / 1000),
        success_url: `${siteUrl()}/${locale}/order/${order.token}`,
        cancel_url: `${siteUrl()}/api/checkout/cancel?token=${order.token}&slug=${encodeURIComponent(artworkSlug)}&locale=${locale}`,
      },
      { idempotencyKey: `checkout_${order.id}` },
    );
    if (!session.url) throw new Error("Stripe returned no payment page");
    await changeOrder(order.id, "pending", { stripe_session_id: session.id });
    return { url: session.url, token: order.token };
  } catch (cause) {
    await changeOrder(order.id, "pending", { status: "expired" });
    throw cause;
  }
}

async function resumeCheckout(artworkId: string, token?: string) {
  const order = token ? await getOrderByToken(token) : null;
  if (order?.status !== "pending" || order.artwork_id !== artworkId || !order.stripe_session_id) {
    return null;
  }
  const session = await getStripe().checkout.sessions.retrieve(order.stripe_session_id);
  return session.status === "open" ? session.url : null;
}

/** The buyer went back without paying, so the artwork is free again. */
export async function cancelCheckout(token: string) {
  const order = await getOrderByToken(token);
  if (order?.status !== "pending" || !order.stripe_session_id) return;
  try {
    await getStripe().checkout.sessions.expire(order.stripe_session_id);
  } catch (error) {
    // Already paid or expired: the webhook and order page take care of it.
    if (error instanceof Stripe.errors.StripeInvalidRequestError) return;
    throw error;
  }
  await changeOrder(order.id, "pending", { status: "expired" });
}

export async function handleExpiredSession(sessionId: string) {
  const order = await findOrder("stripe_session_id", sessionId);
  if (order) await changeOrder(order.id, "pending", { status: "expired" });
}

/** The same payment in another message. Stripe doesn't promise which one arrives first. */
export async function fulfillPaymentIntent(paymentIntent: Stripe.PaymentIntent) {
  const orderId = paymentIntent.metadata.order_id;
  const order = orderId ? await getOrderById(orderId) : null;
  if (order?.stripe_session_id) await fulfillSession(order.stripe_session_id);
}

/**
 * Records a successful payment. Called by Stripe's webhook and by the order page, whichever
 * comes first, so it has to be safe to run many times.
 */
export async function fulfillSession(sessionId: string) {
  const stripe = getStripe();
  const session = await stripe.checkout.sessions.retrieve(sessionId, {
    expand: ["payment_intent"],
  });
  const orderId = session.metadata?.order_id;
  const paymentIntent = session.payment_intent as Stripe.PaymentIntent | null;
  if (!orderId || !paymentIntent || session.payment_status !== "paid") return;

  const shipping = session.collected_information?.shipping_details;
  const { data: result, error } = await getServiceClient().rpc("mark_order_paid", {
    p_order_id: orderId,
    p_payment_intent_id: paymentIntent.id,
    p_charge_id:
      typeof paymentIntent.latest_charge === "string"
        ? paymentIntent.latest_charge
        : (paymentIntent.latest_charge?.id ?? null),
    p_buyer_name: session.customer_details?.name ?? shipping?.name ?? "",
    p_buyer_email: session.customer_details?.email ?? "",
    p_buyer_phone: session.customer_details?.phone ?? "",
    p_shipping_address: shipping ? { name: shipping.name, ...shipping.address } : null,
  });
  if (error) throw new Error(`Could not mark order as paid: ${error.message}`);

  if (result === "conflict") {
    // The artwork was given to someone else in the meantime, so this buyer gets the money back.
    await stripe.refunds.create(
      { payment_intent: paymentIntent.id },
      { idempotencyKey: `conflict_${paymentIntent.id}` },
    );
    await notifyAdmin("A late payment was refunded automatically", `Order ${orderId}`);
    return;
  }
  if (result === "paid") {
    const order = await getOrderById(orderId);
    if (!order) return;
    await Promise.all([
      notifyBuyer("confirmed", order),
      notifyArtist("sold", order),
      notifyAdmin("New sale", order),
    ]);
  }
}

// ---------------------------------------------------------------------------
// Shipping, delivery and problems
// ---------------------------------------------------------------------------

export async function shipOrder(
  id: string,
  artistId: string,
  details: { carrier: string; tracking: string },
) {
  const order = await getOrderById(id);
  if (!order || order.artist_id !== artistId) return null;
  const now = Date.now();
  const shipped = await changeOrder(
    id,
    "paid",
    {
      ...details,
      status: "shipped",
      shipped_at: new Date(now).toISOString(),
      delivered_at: null,
      release_at: null,
    },
    { withoutIssue: true },
  );
  if (shipped) await notifyBuyer("shipped", shipped);
  return shipped;
}

export async function openIssue(order: OrderRow, issue: OrderIssue, message: string) {
  const updated = await changeOrder(
    order.id,
    ["paid", "shipped", "completed"],
    { issue, issue_message: message.slice(0, 2000), issue_at: new Date().toISOString() },
    // A withdrawal is a legal right, so an earlier problem report must not block it.
    { withoutIssue: issue !== "withdrawal" },
  );
  if (!updated) return null;
  await Promise.all([
    notifyBuyer(issue === "withdrawal" ? "withdrawal" : "problem", updated),
    notifyArtist("issue", updated),
    notifyAdmin(issue === "withdrawal" ? "Buyer withdrew" : "Buyer reported a problem", updated),
  ]);
  return updated;
}

/** The admin settled the issue, so the order continues and the artist can be paid as usual. */
export async function clearIssue(id: string) {
  return changeOrder(id, ["paid", "shipped", "completed"], { issue: null });
}

/**
 * Delivery starts the waiting time. The artist is paid later, so the buyer can still
 * report a problem or withdraw during those days.
 */
export async function markDelivered(id: string) {
  const now = Date.now();
  return changeOrder(
    id,
    "shipped",
    {
      delivered_at: new Date(now).toISOString(),
      release_at: new Date(now + AUTO_RELEASE_DAYS * 86_400_000).toISOString(),
    },
    { withoutIssue: true },
  );
}

// ---------------------------------------------------------------------------
// Paying the artist
// ---------------------------------------------------------------------------

/**
 * Sends the artist's share. The status change to "releasing" is a lock: the buyer, the admin and
 * the daily job can all ask for this, but only one of them gets to send the money.
 */
export async function releaseOrder(id: string, options: { ignoreIssue?: boolean } = {}) {
  const order = await getOrderById(id);
  // Payment waits until delivery is confirmed, even if an admin asks to pay now.
  if (!order?.delivered_at) return null;
  const claimed = await changeOrder(
    id,
    "shipped",
    { status: "releasing", ...(options.ignoreIssue && { issue: null }) },
    { withoutIssue: !options.ignoreIssue },
  );
  return claimed ? sendTransfer(claimed) : null;
}

async function sendTransfer(order: OrderRow) {
  const stripe = getStripe();
  try {
    // An earlier try may have succeeded without us hearing about it.
    const earlier = await stripe.transfers.list({ transfer_group: order.id, limit: 1 });
    if (!earlier.data[0] && !(await checkStripeAccount(order.stripe_account_id)).ready) {
      return holdPayout(order, "Stripe can't pay this artist until their details are complete.");
    }
    const transfer =
      earlier.data[0] ??
      (await stripe.transfers.create(
        {
          amount: order.artist_amount,
          currency: "eur",
          destination: order.stripe_account_id,
          source_transaction: order.charge_id ?? undefined,
          transfer_group: order.id,
          description: `${orderNumber(order.number)} ${order.artwork_title}`,
          metadata: { order_id: order.id },
        },
        { idempotencyKey: `transfer_${order.id}_${order.attempts}` },
      ));

    const completed = await changeOrder(order.id, "releasing", {
      status: "completed",
      transfer_id: transfer.id,
      completed_at: new Date().toISOString(),
    });
    if (completed) await notifyArtist("paid", completed);
    return completed;
  } catch (error) {
    // Without an answer from Stripe we can't know what happened: the daily job tries again.
    if (!(error instanceof Stripe.errors.StripeError) || !error.statusCode) throw error;
    return holdPayout(order, error.message);
  }
}

/** Nothing was sent. The admin decides when to try again. */
async function holdPayout(order: OrderRow, reason: string) {
  const held = await changeOrder(order.id, "releasing", {
    status: "shipped",
    issue: "payout_failed",
    issue_message: reason,
    issue_at: new Date().toISOString(),
    // The next try needs a new idempotency key, or Stripe repeats the old error.
    attempts: order.attempts + 1,
  });
  if (held) await notifyAdmin("Paying the artist failed", held);
  return null;
}

/** Daily job: pays artists whose waiting time is over and repairs unfinished work. */
export async function releaseDueOrders() {
  const db = getServiceClient();
  const now = new Date();
  const stuckBefore = new Date(now.getTime() - STUCK_AFTER_MINUTES * 60_000).toISOString();

  const [due, stuck] = await Promise.all([
    db.from("orders").select("*").eq("livemode", isLiveMode).eq("status", "shipped")
      .is("issue", null).not("delivered_at", "is", null).lte("release_at", now.toISOString()).limit(100),
    db.from("orders").select("*").eq("livemode", isLiveMode).eq("status", "releasing")
      .lte("updated_at", stuckBefore).limit(100),
  ]);
  const error = due.error ?? stuck.error;
  if (error) throw new Error(`Could not load orders to pay: ${error.message}`);

  let paid = 0;
  let failed = 0;
  const jobs = [
    ...(due.data as OrderRow[]).map((order) => () => releaseOrder(order.id)),
    ...(stuck.data as OrderRow[]).map((order) => () => sendTransfer(order)),
  ];
  for (const job of jobs) {
    try {
      if (await job()) paid += 1;
      else failed += 1;
    } catch (cause) {
      failed += 1;
      console.error("Could not pay an artist:", cause);
    }
  }
  return { paid, failed };
}

// ---------------------------------------------------------------------------
// Refunds and disputes
// ---------------------------------------------------------------------------

/** Returns everything the buyer paid. If the artist was already paid, takes that money back first. */
export async function refundOrder(id: string) {
  const before = await getOrderById(id);
  if (!before?.payment_intent_id) return null;
  if (!["paid", "shipped", "completed", "refunding"].includes(before.status)) return null;

  const order = await changeOrder(id, before.status, { status: "refunding" });
  if (!order) return null;

  const stripe = getStripe();
  try {
    if (order.transfer_id) {
      const transfer = await stripe.transfers.retrieve(order.transfer_id);
      if (!transfer.reversed) {
        await stripe.transfers.createReversal(
          order.transfer_id,
          {},
          { idempotencyKey: `reversal_${order.id}_${order.attempts}` },
        );
      }
    }
    const intent = await stripe.paymentIntents.retrieve(before.payment_intent_id, {
      expand: ["latest_charge"],
    });
    const charge = intent.latest_charge as Stripe.Charge | null;
    if (!charge?.refunded) {
      await stripe.refunds.create(
        { payment_intent: before.payment_intent_id },
        { idempotencyKey: `refund_${order.id}_${order.attempts}` },
      );
    }
  } catch (error) {
    if (!(error instanceof Stripe.errors.StripeError) || !error.statusCode) throw error;
    console.error("Refund failed:", error.message);
    // Works out the earlier status from the dates, because a stuck refund no longer knows it.
    const previous = order.transfer_id ? "completed" : order.shipped_at ? "shipped" : "paid";
    await changeOrder(id, "refunding", { status: previous, attempts: order.attempts + 1 });
    return null;
  }
  return finishRefund(id);
}

async function finishRefund(id: string) {
  const refunded = await changeOrder(id, ["paid", "shipped", "completed", "refunding"], {
    status: "refunded",
    refunded_at: new Date().toISOString(),
    issue: null,
  });
  if (!refunded) return null;

  // Never shipped: the artist still has it, so it goes back on sale.
  if (!refunded.shipped_at && refunded.artwork_id) {
    const { error } = await getServiceClient()
      .from("artworks")
      .update({ status: "available" })
      .eq("id", refunded.artwork_id)
      .eq("status", "sold");
    if (error) console.error("Could not put the artwork back on sale:", error.message);
  }
  await Promise.all([notifyBuyer("refunded", refunded), notifyArtist("refunded", refunded)]);
  return refunded;
}

/**
 * Stripe can report a dispute before the payment itself. The order is found by the charge,
 * then by the payment, and the payment is recorded first if that message has not arrived yet.
 */
async function findPaidOrder(chargeId: string, paymentIntent: string | Stripe.PaymentIntent | null) {
  const intentId = typeof paymentIntent === "string" ? paymentIntent : paymentIntent?.id;
  let order = (await findOrder("charge_id", chargeId)) ??
    (intentId ? await findOrder("payment_intent_id", intentId) : null);

  if (!order && intentId) {
    const intent = await getStripe().paymentIntents.retrieve(intentId);
    order = intent.metadata.order_id ? await getOrderById(intent.metadata.order_id) : null;
  }
  if (order?.status === "pending" && order.stripe_session_id) {
    await fulfillSession(order.stripe_session_id);
    order = await getOrderById(order.id);
  }
  // An error makes Stripe send the message again, instead of losing the dispute or refund.
  if (!order || order.status === "pending") {
    throw new Error(`Payment ${chargeId} is not recorded yet`);
  }
  return order;
}

/** A refund made in the Stripe Dashboard, or the confirmation of our own. */
export async function handleRefundedCharge(charge: Stripe.Charge) {
  if (!charge.refunded) return;
  const order = await findPaidOrder(charge.id, charge.payment_intent);
  if (order.status === "refunded" || order.status === "refunding") return;
  await finishRefund(order.id);
  if (order.transfer_id) {
    await notifyAdmin("Refunded in Stripe, but the artist was already paid", order);
  }
}

export async function handleDispute(dispute: Stripe.Dispute, closed: boolean) {
  const chargeId = typeof dispute.charge === "string" ? dispute.charge : dispute.charge.id;
  const order = await findPaidOrder(chargeId, dispute.payment_intent);

  if (!closed) {
    await changeOrder(order.id, ["paid", "shipped", "releasing", "completed"], {
      issue: "dispute",
      issue_message: dispute.reason,
      issue_at: new Date().toISOString(),
    });
    await notifyAdmin("The buyer's bank disputes a payment. Answer it in Stripe", order);
    return;
  }
  if (dispute.status === "lost") {
    await changeOrder(order.id, ["paid", "shipped", "completed"], {
      status: "refunded",
      refunded_at: new Date().toISOString(),
      issue: null,
    });
    await notifyAdmin("A dispute was lost", order);
  } else {
    if (order.issue === "dispute") await changeOrder(order.id, order.status, { issue: null });
    await notifyAdmin("A dispute was closed in your favour", order);
  }
}
