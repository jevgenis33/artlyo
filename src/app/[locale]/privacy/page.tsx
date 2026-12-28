import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PolicyArticle } from "@/components/layout/PolicyArticle";
import { PRIVACY_UPDATED, getPrivacyPolicy } from "@/content/privacy";
import { paymentsEnabled } from "@/lib/payments/stripe";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const policy = getPrivacyPolicy(locale, paymentsEnabled);
  return { title: `${policy.title} - Artlyo`, description: policy.intro };
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <PolicyArticle
      policy={getPrivacyPolicy(locale, paymentsEnabled)}
      updated={PRIVACY_UPDATED}
      locale={locale}
    />
  );
}
