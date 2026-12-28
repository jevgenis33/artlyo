"use client";

import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";
import { LanguageSwitcher } from "./LanguageSwitcher";
import { Logo } from "@/components/brand/Logo";
import { useSignedIn } from "./useSignedIn";
import { Menu, UserRound, X } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

export function Header() {
  const t = useTranslations("nav");
  const [mobileOpen, setMobileOpen] = useState(false);
  const signedIn = useSignedIn();
  const account = signedIn
    ? { href: "/account", label: t("account") }
    : { href: "/sign-in", label: t("signIn") };

  const links = [
    { href: "/explore", label: t("explore") },
    { href: "/auctions", label: t("auctions") },
    { href: "/manifesto", label: t("manifesto") },
    { href: "/sell", label: t("sell") },
    { href: "/about", label: t("about") },
  ] as const;

  return (
    <header className="sticky top-0 z-30 border-b border-stone-200/80 bg-white/90 backdrop-blur-md">
      <div className="mx-auto flex h-24 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="transition-opacity hover:opacity-80" aria-label="Artlyo">
          <Logo size="md" mark="mark" />
        </Link>

        <nav className="hidden items-center gap-8 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="text-sm text-stone-600 transition-colors hover:text-stone-900"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <Link
            href={account.href}
            className="flex items-center gap-2 whitespace-nowrap rounded-full bg-stone-900 px-5 py-2.5 text-sm font-medium text-white transition-colors hover:bg-stone-800"
          >
            <UserRound className="h-4 w-4" />
            {account.label}
          </Link>
        </div>

        <div className="flex items-center gap-2 md:hidden">
          <LanguageSwitcher />
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="rounded-lg p-2 text-stone-600 hover:bg-stone-100"
            aria-label="Menu"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      <div
        className={cn(
          "border-t border-stone-100 bg-white md:hidden",
          mobileOpen ? "block" : "hidden",
        )}
      >
        <nav className="flex flex-col px-4 py-4">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="border-b border-stone-50 py-3 text-stone-700"
            >
              {link.label}
            </Link>
          ))}
          <Link
            href={account.href}
            onClick={() => setMobileOpen(false)}
            className="mt-4 rounded-full bg-stone-900 py-3 text-center text-sm font-medium text-white"
          >
            {account.label}
          </Link>
        </nav>
      </div>
    </header>
  );
}
