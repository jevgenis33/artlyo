"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { ExternalLink } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Label } from "@/components/ui/Input";
import { openStripe } from "@/lib/actions/payouts";

export function StripeButton({
  target,
  label,
  countries,
}: {
  target: "onboarding" | "dashboard";
  label: string;
  /** Asked only once: Stripe can't change the country of an account later. */
  countries?: { code: string; name: string }[];
}) {
  const t = useTranslations("payouts");
  const locale = useLocale();
  const [country, setCountry] = useState("LV");
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function open() {
    setBusy(true);
    setFailed(false);
    const result = await openStripe(target, locale, country).catch(() => ({ error: true as const }));
    if ("url" in result) {
      window.location.assign(result.url);
      return;
    }
    setFailed(true);
    setBusy(false);
  }

  return (
    <div className="mt-5">
      {countries && (
        <div className="mb-5 max-w-sm">
          <Label htmlFor="payout-country">{t("country")}</Label>
          <select
            id="payout-country"
            value={country}
            onChange={(event) => setCountry(event.target.value)}
            className="h-11 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20"
          >
            {countries.map(({ code, name }) => (
              <option key={code} value={code}>
                {name}
              </option>
            ))}
          </select>
          <p className="mt-1.5 text-xs text-stone-500">{t("countryHint")}</p>
        </div>
      )}
      <Button disabled={busy} onClick={open}>
        <ExternalLink className="h-4 w-4" />
        {label}
      </Button>
      {failed && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {t("error")}
        </p>
      )}
    </div>
  );
}
