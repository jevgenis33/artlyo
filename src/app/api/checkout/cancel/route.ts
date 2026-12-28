import { NextResponse, type NextRequest } from "next/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { cancelCheckout } from "@/lib/payments/orders";
import { paymentsEnabled, siteUrl } from "@/lib/payments/stripe";

/** The back button on Stripe's payment page leads here. */
export async function GET(request: NextRequest) {
  const { searchParams } = request.nextUrl;
  const requested = searchParams.get("locale") ?? "";
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const slug = searchParams.get("slug") ?? "";

  if (paymentsEnabled) {
    try {
      await cancelCheckout(searchParams.get("token") ?? "");
    } catch (error) {
      // The artwork is freed anyway when the payment page expires.
      console.error("Could not cancel checkout:", error);
    }
  }
  return NextResponse.redirect(
    `${siteUrl()}/${locale}/${slug ? `artwork/${encodeURIComponent(slug)}` : "explore"}`,
  );
}
