import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { CheckCircle2 } from "lucide-react";
import { SellerDetailsForm } from "@/components/account/SellerDetailsForm";
import { StripeButton } from "@/components/account/StripeButton";
import { requireArtist } from "@/lib/auth/artist";
import { AUTO_RELEASE_DAYS, COMMISSION_PERCENT, SELLER_COUNTRIES } from "@/lib/payments/config";
import { getSellerAccount, refreshSellerAccount } from "@/lib/payments/sellers";
import { paymentsEnabled } from "@/lib/payments/stripe";

type Props = { params: Promise<{ locale: string }> };

export default async function PayoutsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { profile } = await requireArtist(locale);
  if (!paymentsEnabled) notFound();
  const t = await getTranslations("payouts");

  const saved = await getSellerAccount(profile.id);
  const account = saved && (await refreshSellerAccount(saved));
  const names = new Intl.DisplayNames([locale], { type: "region" });
  const countries = SELLER_COUNTRIES.map((code) => ({ code, name: names.of(code) ?? code })).sort(
    (a, b) => a.name.localeCompare(b.name, locale),
  );

  const card = "rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60 sm:p-8";

  return (
    <div className="max-w-3xl space-y-6">
      <p className="text-stone-600">
        {t("intro", { percent: COMMISSION_PERCENT, days: AUTO_RELEASE_DAYS })}
      </p>

      <section className={card}>
        <h2 className="font-serif text-xl text-stone-900">{t("step1")}</h2>
        <p className="mt-2 text-sm text-stone-600">{t("step1Desc")}</p>
        <SellerDetailsForm profile={profile} />
      </section>

      <section className={card}>
        <h2 className="font-serif text-xl text-stone-900">{t("step2")}</h2>
        {account?.ready ? (
          <>
            <p className="mt-3 flex items-center gap-2 text-sm font-medium text-green-700">
              <CheckCircle2 className="h-5 w-5" />
              {t("ready")}
            </p>
            {account.needsDetails && (
              <div className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5">
                <p className="text-sm text-amber-900">{t("detailsNeeded")}</p>
                <StripeButton target="onboarding" label={t("continue")} />
              </div>
            )}
            <StripeButton target="dashboard" label={t("manage")} />
          </>
        ) : profile.status !== "approved" ? (
          <p className="mt-2 text-sm text-stone-600">{t("needApproval")}</p>
        ) : !profile.seller_type ? (
          <p className="mt-2 text-sm text-stone-600">{t("needStep1")}</p>
        ) : (
          <>
            <p className="mt-2 text-sm text-stone-600">
              {t(account ? "unfinished" : "step2Desc")}
            </p>
            <StripeButton
              target="onboarding"
              label={t(account ? "continue" : "connect")}
              countries={account ? undefined : countries}
            />
          </>
        )}
      </section>

      <section className={card}>
        <h2 className="font-serif text-xl text-stone-900">{t("step3")}</h2>
        <p className="mt-2 text-sm text-stone-600">{t("step3Desc")}</p>
      </section>
    </div>
  );
}
