import "server-only";
import { cookies } from "next/headers";
import { createServerClient } from "@supabase/ssr";
import { SUPABASE_ANON_KEY, SUPABASE_URL } from "./config";

/** Acts as the signed-in visitor, so row level security applies. Create one per request. */
export async function createSessionClient() {
  const cookieStore = await cookies();

  return createServerClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    global: {
      // Next.js reuses the answer of identical GET requests within one page render, so reading
      // a row right after creating it would still return "not found". A signal opts out.
      fetch: (input, init) =>
        fetch(input, { ...init, signal: init?.signal ?? new AbortController().signal }),
    },
    cookies: {
      getAll: () => cookieStore.getAll(),
      setAll(cookiesToSet) {
        try {
          for (const { name, value, options } of cookiesToSet) {
            cookieStore.set(name, value, options);
          }
        } catch {
          // Server Components can't write cookies. proxy.ts refreshes the session for them.
        }
      },
    },
  });
}
