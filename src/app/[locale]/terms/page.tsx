import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PolicyArticle } from "@/components/layout/PolicyArticle";
import { TERMS_UPDATED, termsOfSale } from "@/content/terms";
import type { Locale } from "@/i18n/routing";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const terms = termsOfSale[locale as Locale] ?? termsOfSale.en;
  return { title: `${terms.title} - Artlyo`, description: terms.intro };
}

export default async function TermsPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  return (
    <PolicyArticle
      policy={termsOfSale[locale as Locale] ?? termsOfSale.en}
      updated={TERMS_UPDATED}
      locale={locale}
    />
  );
}
