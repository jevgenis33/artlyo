"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

/** Checks again every few seconds, for up to a minute, until the payment is confirmed. */
export function RefreshWhilePending() {
  const router = useRouter();

  useEffect(() => {
    let tries = 0;
    const timer = setInterval(() => {
      tries += 1;
      router.refresh();
      if (tries >= 15) clearInterval(timer);
    }, 4000);
    return () => clearInterval(timer);
  }, [router]);

  return null;
}
