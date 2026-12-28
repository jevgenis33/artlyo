import { revalidatePath } from "next/cache";
import type Stripe from "stripe";
import {
  fulfillPaymentIntent,
  fulfillSession,
  handleDispute,
  handleExpiredSession,
  handleRefundedCharge,
} from "@/lib/payments/orders";
import { handleFailedPayout, syncSellerAccount } from "@/lib/payments/sellers";
import { getStripe, isLiveMode, paymentsEnabled } from "@/lib/payments/stripe";

export const maxDuration = 60;

/**
 * Stripe can use separate secrets for Artlyo's own events, artists' accounts and account changes.
 * They all come to this address, so the setting can hold several secrets separated by commas.
 */
const secrets = (process.env.STRIPE_WEBHOOK_SECRET ?? "")
  .split(",")
  .map((secret) => secret.trim())
  .filter(Boolean);

/** Returns the event if one of the secrets matches its signature, otherwise null. */
function verify<T>(parse: (secret: string) => T): T | null {
  for (const secret of secrets) {
    try {
      return parse(secret);
    } catch {
      // Signed with another secret, or not by Stripe at all.
    }
  }
  return null;
}

/** Account changes arrive as short "thin" events in a different format. */
function isThinEvent(body: string) {
  try {
    return (JSON.parse(body) as { object?: string } | null)?.object === "v2.core.event";
  } catch {
    return false;
  }
}

async function handleAccountEvent(event: Stripe.V2.Core.EventNotification) {
  switch (event.type) {
    case "v2.core.account.updated":
    case "v2.core.account[requirements].updated":
    case "v2.core.account[configuration.recipient].updated":
    case "v2.core.account[configuration.recipient].capability_status_updated":
      await syncSellerAccount(event.related_object.id);
      break;
  }
}

async function handlePaymentEvent(event: Stripe.Event) {
  switch (event.type) {
    case "checkout.session.completed":
    case "checkout.session.async_payment_succeeded":
      await fulfillSession(event.data.object.id);
      break;
    case "payment_intent.succeeded":
      await fulfillPaymentIntent(event.data.object);
      break;
    case "payment_intent.payment_failed":
      // Stripe's page shows the reason to the buyer, who can try again until it expires.
      console.warn(
        `Payment failed for order ${event.data.object.metadata.order_id}:`,
        event.data.object.last_payment_error?.code,
      );
      break;
    case "checkout.session.expired":
      await handleExpiredSession(event.data.object.id);
      break;
    case "charge.refunded":
      await handleRefundedCharge(event.data.object);
      break;
    case "charge.dispute.created":
      await handleDispute(event.data.object, false);
      break;
    case "charge.dispute.closed":
      await handleDispute(event.data.object, true);
      break;
    case "payout.failed":
      await handleFailedPayout(event.data.object, event.account);
      break;
  }
}

/** Stripe reports changes here. An error answer makes Stripe send the same event again later. */
export async function POST(request: Request) {
  if (!paymentsEnabled || secrets.length === 0) {
    return new Response("Payments are off", { status: 503 });
  }

  const stripe = getStripe();
  const body = await request.text();
  const signature = request.headers.get("stripe-signature") ?? "";

  const thin = isThinEvent(body);
  const accountEvent = thin
    ? verify((secret) => stripe.parseEventNotification(body, signature, secret))
    : null;
  const paymentEvent = thin
    ? null
    : verify((secret) => stripe.webhooks.constructEvent(body, signature, secret));

  const event = accountEvent ?? paymentEvent;
  if (!event) return new Response("Invalid signature", { status: 400 });
  if (event.livemode !== isLiveMode) return new Response("Wrong mode", { status: 400 });

  try {
    if (accountEvent) await handleAccountEvent(accountEvent);
    if (paymentEvent) await handlePaymentEvent(paymentEvent);
  } catch (error) {
    console.error(`Could not handle ${event.type}:`, error);
    return new Response("Failed", { status: 500 });
  }

  revalidatePath("/[locale]/artwork/[slug]", "page");
  revalidatePath("/[locale]/explore", "page");
  return Response.json({ received: true });
}
