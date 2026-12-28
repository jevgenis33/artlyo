"use client";

import { useEffect, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Lock } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { buyArtwork } from "@/lib/actions/orders";

export function BuyButton({ artworkId, artworkSlug }: { artworkId: string; artworkSlug: string }) {
  const t = useTranslations("checkout");
  const locale = useLocale();
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<"reserved" | "unavailable" | "failed" | null>(null);

  // Coming back from the payment page restores this page as it was, with the button disabled.
  useEffect(() => {
    const reset = (event: PageTransitionEvent) => event.persisted && setBusy(false);
    window.addEventListener("pageshow", reset);
    return () => window.removeEventListener("pageshow", reset);
  }, []);

  async function buy() {
    setBusy(true);
    setError(null);
    try {
      const result = await buyArtwork(artworkId, artworkSlug, locale);
      if ("url" in result) {
        window.location.assign(result.url);
        return;
      }
      setError(result.error);
    } catch {
      setError("failed");
    }
    setBusy(false);
  }

  return (
    <div className="mt-6">
      <Button size="lg" className="w-full" disabled={busy} onClick={buy}>
        <Lock className="h-4 w-4" />
        {busy ? t("opening") : t("buy")}
      </Button>
      {error && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {t(`error_${error}`)}
        </p>
      )}
    </div>
  );
}
