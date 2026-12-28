"use client";

import { useSyncExternalStore } from "react";

const SESSION_COOKIE = /(?:^|;\s*)sb-[^=;]+-auth-token(?:\.\d+)?=/;

const subscribe = () => () => {};

/**
 * Only decides which menu link to show. Checking the cookie here keeps public pages
 * static and free of the Supabase library; private pages verify the session on the server.
 */
export function useSignedIn() {
  return useSyncExternalStore(
    subscribe,
    () => SESSION_COOKIE.test(document.cookie),
    () => false,
  );
}
