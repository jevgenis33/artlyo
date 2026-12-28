import type { NextRequest } from "next/server";
import createMiddleware from "next-intl/middleware";
import { createServerClient, type CookieOptions } from "@supabase/ssr";
import { routing } from "./i18n/routing";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "./lib/supabase/config";

const handleI18n = createMiddleware(routing);

// Only these pages read the session. Public pages must keep working when Supabase is down.
const SESSION_PATHS = /^\/[a-z]{2}\/(account|sign-in)(\/|$)/;

export default async function proxy(request: NextRequest) {
  const hasSession = request.cookies.getAll().some(({ name }) => name.startsWith("sb-"));

  if (!SUPABASE_URL || !hasSession || !SESSION_PATHS.test(request.nextUrl.pathname)) {
    return handleI18n(request);
  }

  const pendingCookies: { name: string; value: string; options: CookieOptions }[] = [];
  const pendingHeaders: Record<string, string> = {};

  const supabase = createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    cookies: {
      getAll: () => request.cookies.getAll(),
      setAll(cookiesToSet, headers) {
        for (const cookie of cookiesToSet) {
          request.cookies.set(cookie.name, cookie.value);
          pendingCookies.push(cookie);
        }
        Object.assign(pendingHeaders, headers);
      },
    },
  });

  // Refreshes an expired session before the page renders. Access checks live in lib/auth/artist.ts.
  await supabase.auth.getClaims();

  const response = handleI18n(request);
  for (const { name, value, options } of pendingCookies) {
    response.cookies.set(name, value, options);
  }
  for (const [name, value] of Object.entries(pendingHeaders)) {
    response.headers.set(name, value);
  }
  return response;
}

export const config = {
  matcher: ["/", "/(en|lv|ru|de|no|es|zh)/:path*"],
};
