import { NextResponse, type NextRequest } from "next/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getArtistSession } from "@/lib/auth/artist";
import { createOnboardingUrl, getSellerAccount } from "@/lib/payments/sellers";
import { paymentsEnabled, siteUrl } from "@/lib/payments/stripe";

/** Stripe sends artists here when their one-time link is too old, to get a fresh one. */
export async function GET(request: NextRequest) {
  const requested = request.nextUrl.searchParams.get("locale") ?? "";
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;

  const session = await getArtistSession();
  if (!session) return NextResponse.redirect(`${siteUrl()}/${locale}/sign-in`);

  const account = paymentsEnabled ? await getSellerAccount(session.profile.id) : null;
  return NextResponse.redirect(
    account
      ? await createOnboardingUrl(account, locale)
      : `${siteUrl()}/${locale}/account/payouts`,
  );
}
