import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { ImagePlus, Mail, UserRound } from "lucide-react";
import { redirect } from "@/i18n/navigation";
import { getUser } from "@/lib/auth/artist";
import { GoogleSignInButton } from "@/components/auth/GoogleSignInButton";
import { PrivacyNote } from "@/components/layout/PrivacyNote";

type Props = {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{ error?: string }>;
};

export const metadata: Metadata = { robots: { index: false } };

export default async function SignInPage({ params, searchParams }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  if (await getUser()) return redirect({ href: "/account", locale });

  const { error } = await searchParams;
  const t = await getTranslations("auth");

  const benefits = [
    { icon: UserRound, label: t("benefit1") },
    { icon: ImagePlus, label: t("benefit2") },
    { icon: Mail, label: t("benefit3") },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="grid overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-stone-200/60 md:grid-cols-2">
        <div className="bg-gradient-to-br from-amber-900 to-stone-900 p-8 text-white sm:p-12">
          <p className="text-xs font-medium uppercase tracking-[0.35em] text-amber-200/90">
            Art loves you
          </p>
          <h2 className="mt-4 font-serif text-3xl leading-tight">{t("sideTitle")}</h2>
          <ul className="mt-8 space-y-5">
            {benefits.map((benefit) => (
              <li key={benefit.label} className="flex items-start gap-3 text-stone-200">
                <benefit.icon className="mt-0.5 h-5 w-5 shrink-0 text-amber-200" />
                {benefit.label}
              </li>
            ))}
          </ul>
        </div>

        <div className="flex flex-col justify-center p-8 sm:p-12">
          <h1 className="font-serif text-3xl text-stone-900">{t("title")}</h1>
          <p className="mt-3 text-stone-600">{t("subtitle")}</p>
          {error && (
            <p role="alert" className="mt-6 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-700">
              {t("error")}
            </p>
          )}
          <div className="mt-8">
            <GoogleSignInButton />
          </div>
          <p className="mt-6 text-sm text-stone-500">{t("approvalNote")}</p>
          <PrivacyNote className="mt-3 text-sm text-stone-500" />
        </div>
      </div>
    </div>
  );
}
