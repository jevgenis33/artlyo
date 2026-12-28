import "server-only";
import type Stripe from "stripe";
import type { Artist, Artwork } from "@/lib/types";
import { getServiceClient } from "@/lib/supabase/service";
import { notifyAdmin, notifySeller } from "./notifications";
import { getStripe, isLiveMode, paymentsEnabled, siteUrl } from "./stripe";
import type { SellerAccountRow } from "./types";

/** Stripe calls Norwegian "nb". */
export function stripeLocale(locale: string) {
  return locale === "no" ? "nb" : locale;
}

export async function getSellerAccount(artistId: string) {
  const { data, error } = await getServiceClient()
    .from("seller_accounts")
    .select("*")
    .eq("artist_id", artistId)
    .eq("livemode", isLiveMode)
    .maybeSingle();
  if (error) throw new Error(`Could not load seller account: ${error.message}`);
  return data as SellerAccountRow | null;
}

/** Asks Stripe whether the account can receive money right now. */
export async function checkStripeAccount(stripeAccountId: string) {
  const account = await getStripe().v2.core.accounts.retrieve(stripeAccountId, {
    include: ["configuration.recipient", "requirements"],
  });
  const deadline = account.requirements?.summary?.minimum_deadline?.status;
  return {
    ready:
      account.configuration?.recipient?.capabilities?.stripe_balance?.stripe_transfers?.status ===
      "active",
    /** Stripe asks for something now, or has already limited the account because of it. */
    needsDetails: deadline === "currently_due" || deadline === "past_due",
  };
}

/** Remembers Stripe's current answer, and tells the artist when payments to them stop. */
export async function refreshSellerAccount(account: SellerAccountRow) {
  const { ready, needsDetails } = await checkStripeAccount(account.stripe_account_id);

  if (ready !== account.ready) {
    const { data, error } = await getServiceClient()
      .from("seller_accounts")
      .update({ ready })
      .eq("stripe_account_id", account.stripe_account_id)
      .eq("ready", !ready)
      .select("*")
      .maybeSingle();
    if (error) throw new Error(`Could not update seller account: ${error.message}`);
    // Several events arrive for one change. Only the one that changed the row sends the email.
    if (data && !ready) await notifySeller("detailsNeeded", account);
  }
  return { ...account, ready, needsDetails };
}

async function findByStripeId(stripeAccountId: string) {
  const { data, error } = await getServiceClient()
    .from("seller_accounts")
    .select("*")
    .eq("stripe_account_id", stripeAccountId)
    .maybeSingle();
  if (error) throw new Error(`Could not load seller account: ${error.message}`);
  return data as SellerAccountRow | null;
}

/** Stripe's message only says that something changed, so we always ask for the current state. */
export async function syncSellerAccount(stripeAccountId: string) {
  const account = await findByStripeId(stripeAccountId);
  if (account) await refreshSellerAccount(account);
}

/** A bank rejected money that Stripe tried to pay out. It stays in the Stripe account. */
export async function handleFailedPayout(payout: Stripe.Payout, stripeAccountId?: string) {
  const reason = payout.failure_message ?? payout.failure_code ?? "Unknown reason";
  if (!stripeAccountId) {
    await notifyAdmin("Stripe could not pay out to Artlyo's bank account", reason);
    return;
  }
  const account = await findByStripeId(stripeAccountId);
  if (!account) return;
  await Promise.all([
    notifySeller("payoutFailed", account),
    notifyAdmin("An artist's bank rejected a payout", `${stripeAccountId}: ${reason}`),
  ]);
}

/** Artlyo is responsible for fees, refunds and disputes. Stripe checks the artist's identity. */
export async function createSellerAccount(options: {
  artistId: string;
  name: string;
  email: string;
  country: string;
  isBusiness: boolean;
  website?: string | null;
  locale: string;
}) {
  const existing = await getSellerAccount(options.artistId);
  if (existing) return existing;

  const stripeAccount = await getStripe().v2.core.accounts.create(
    {
      contact_email: options.email,
      display_name: options.name,
      dashboard: "express",
      identity: {
        country: options.country.toLowerCase(),
        ...(!options.isBusiness && { entity_type: "individual" }),
      },
      defaults: {
        currency: "eur",
        locales: [stripeLocale(options.locale)],
        ...(options.website && { profile: { business_url: options.website } }),
        responsibilities: { fees_collector: "application", losses_collector: "application" },
      },
      configuration: {
        recipient: {
          capabilities: { stripe_balance: { stripe_transfers: { requested: true } } },
        },
      },
      metadata: { artist_id: options.artistId },
    },
    { idempotencyKey: `seller_${options.artistId}_${options.country}_${options.isBusiness}` },
  );

  const account = {
    artist_id: options.artistId,
    livemode: isLiveMode,
    stripe_account_id: stripeAccount.id,
    locale: options.locale,
  };
  const { error } = await getServiceClient().from("seller_accounts").insert(account);
  // 23505: a parallel click already saved it.
  if (error && error.code !== "23505") {
    throw new Error(`Could not save seller account: ${error.message}`);
  }
  return { ...account, ready: false };
}

/** One-time address of Stripe's form for identity and bank details. */
export async function createOnboardingUrl(account: SellerAccountRow, locale: string) {
  const link = await getStripe().v2.core.accountLinks.create({
    account: account.stripe_account_id,
    use_case: {
      type: "account_onboarding",
      account_onboarding: {
        collection_options: { fields: "eventually_due" },
        refresh_url: `${siteUrl()}/api/payouts/onboarding?locale=${locale}`,
        return_url: `${siteUrl()}/${locale}/account/payouts`,
      },
    },
  });
  return link.url;
}

/** One-time address of the artist's own Stripe page with payouts and bank details. */
export async function createDashboardUrl(account: SellerAccountRow, locale: string) {
  const link = await getStripe().v2.core.accountLinks.create({
    account: account.stripe_account_id,
    use_case: {
      type: "account_dashboard",
      account_dashboard: { refresh_url: `${siteUrl()}/${locale}/account/payouts` },
    },
  });
  return link.url;
}

/** Whether the artwork page shows "Buy now". The database checks everything again on purchase. */
export async function isBuyable(artwork: Artwork, artist: Artist) {
  if (
    !paymentsEnabled ||
    artwork.status !== "available" ||
    artwork.shippingPrice === undefined ||
    !artist.seller
  ) {
    return false;
  }
  try {
    return (await getSellerAccount(artist.id))?.ready === true;
  } catch (error) {
    console.error("Could not check whether the artwork is for sale:", error);
    return false;
  }
}
