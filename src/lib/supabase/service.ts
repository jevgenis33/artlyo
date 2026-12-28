import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { SUPABASE_URL } from "./config";

let client: SupabaseClient | null = null;

/** Full database access that skips row level security. Check who is asking before using it. */
export function getServiceClient() {
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY;
  if (!SUPABASE_URL || !key) throw new Error("SUPABASE_SERVICE_ROLE_KEY is not set");

  client ??= createClient(SUPABASE_URL, key, {
    auth: { persistSession: false, autoRefreshToken: false },
    global: {
      // Orders change during a request. A signal stops Next.js from reusing earlier answers.
      fetch: (input, init) =>
        fetch(input, { ...init, signal: init?.signal ?? new AbortController().signal }),
    },
  });
  return client;
}
