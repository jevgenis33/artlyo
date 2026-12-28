import "server-only";
import Stripe from "stripe";

/** Fixed, so updating the library can't change how payments behave. Webhooks use the same one. */
const API_VERSION = "2026-12-16.endive";

const key = process.env.STRIPE_SECRET_KEY ?? "";
let client: Stripe | null = null;

export const isLiveMode = /^(sk|rk)_live_/.test(key);

/** Test payments must never appear on the public site, where they would mark artworks as sold. */
export const paymentsEnabled = Boolean(key) && (isLiveMode || process.env.VERCEL_ENV !== "production");

export function getStripe() {
  if (!paymentsEnabled) throw new Error("Payments are not enabled");
  client ??= new Stripe(key, { apiVersion: API_VERSION });
  return client;
}

/** Address of this copy of the site. Test purchases must come back here, not to the live site. */
export function siteUrl() {
  if (process.env.VERCEL_ENV === "production") {
    return (
      process.env.NEXT_PUBLIC_SITE_URL?.replace(/\/+$/, "") ||
      `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
    );
  }
  return process.env.VERCEL_URL ? `https://${process.env.VERCEL_URL}` : "http://localhost:3000";
}
