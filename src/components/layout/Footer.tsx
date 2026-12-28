"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";
import { COMPANY } from "@/lib/company";

export function Footer({ showTerms }: { showTerms: boolean }) {
  const t = useTranslations("footer");
  const nav = useTranslations("nav");

  return (
    <footer className="mt-auto border-t border-stone-200 bg-stone-50">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-8 md:grid-cols-4">
          <div className="md:col-span-2">
            <Link
              href="/"
              className="inline-block transition-opacity hover:opacity-80"
              aria-label="Artlyo"
            >
              <Logo size="lg" />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-stone-600">
              {t("tagline")}
            </p>
            <p className="mt-4 text-xs text-stone-400">{t("mvpNote")}</p>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-stone-900">Artlyo</h3>
            <ul className="mt-3 space-y-2 text-sm text-stone-600">
              <li>
                <Link href="/explore" className="hover:text-stone-900">
                  {t("explore")}
                </Link>
              </li>
              <li>
                <Link href="/auctions" className="hover:text-stone-900">
                  {nav("auctions")}
                </Link>
              </li>
              <li>
                <Link href="/sell" className="hover:text-stone-900">
                  {t("sell")}
                </Link>
              </li>
              <li>
                <Link href="/about" className="hover:text-stone-900">
                  {t("about")}
                </Link>
              </li>
              <li>
                <Link href="/manifesto" className="hover:text-stone-900">
                  {t("manifesto")}
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="hover:text-stone-900">
                  {t("privacy")}
                </Link>
              </li>
              {showTerms && (
                <li>
                  <Link href="/terms" className="hover:text-stone-900">
                    {t("terms")}
                  </Link>
                </li>
              )}
            </ul>
          </div>
          <div>
            <h3 className="text-sm font-semibold text-stone-900">{t("contact")}</h3>
            <p className="mt-3 text-sm text-stone-600">
              <a href={`mailto:${COMPANY.email}`} className="hover:text-stone-900">
                {COMPANY.email}
              </a>
            </p>
            <p className="mt-1 text-sm text-stone-600">
              <a href={COMPANY.phoneHref} className="hover:text-stone-900">
                {COMPANY.phone}
              </a>
            </p>
            <p className="mt-3 text-sm leading-relaxed text-stone-500">
              {COMPANY.name}
              <br />
              {t("regNo")} {COMPANY.regNo}
              <br />
              {COMPANY.address}
            </p>
          </div>
        </div>
        <div className="mt-10 border-t border-stone-200 pt-6 text-center text-xs text-stone-400">
          © {new Date().getFullYear()} Artlyo. {t("rights")}
        </div>
      </div>
    </footer>
  );
}
