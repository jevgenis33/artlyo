import { NextResponse, type NextRequest } from "next/server";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { createSessionClient } from "@/lib/supabase/session";

/** Google sends the artist back here through Supabase after sign-in. */
export async function GET(request: NextRequest) {
  const { searchParams, origin } = request.nextUrl;
  const requested = searchParams.get("locale");
  const locale = hasLocale(routing.locales, requested) ? requested : routing.defaultLocale;
  const code = searchParams.get("code");

  let signedIn = false;
  if (code) {
    const supabase = await createSessionClient();
    const { error } = await supabase.auth.exchangeCodeForSession(code);
    if (error) console.error("Sign-in failed:", error.message);
    signedIn = !error;
  } else {
    console.error("Sign-in failed:", searchParams.get("error_description") ?? "no code returned");
  }

  const response = NextResponse.redirect(
    new URL(signedIn ? `/${locale}/account` : `/${locale}/sign-in?error=1`, origin),
  );
  response.headers.set("Cache-Control", "private, no-store");
  return response;
}
