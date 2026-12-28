"use client";

import { useTranslations } from "next-intl";
import { Link, usePathname } from "@/i18n/navigation";
import { cn } from "@/lib/utils";

export function AccountNav({
  isAdmin,
  payments,
}: {
  isAdmin: boolean;
  payments: boolean;
}) {
  const t = useTranslations("account");
  const pathname = usePathname();

  const links = [
    { href: "/account", label: t("works") },
    { href: "/account/profile", label: t("profile") },
    { href: "/account/inquiries", label: t("inquiries") },
    ...(payments
      ? [
          { href: "/account/sales", label: t("sales") },
          { href: "/account/payouts", label: t("payouts") },
        ]
      : []),
    ...(isAdmin && payments ? [{ href: "/account/orders", label: t("orders") }] : []),
    ...(isAdmin ? [{ href: "/account/review", label: t("review") }] : []),
  ];

  return (
    <nav className="flex gap-6 overflow-x-auto overflow-y-hidden border-b border-stone-200">
      {links.map((link) => {
        const active =
          link.href === "/account"
            ? pathname === "/account" || pathname.startsWith("/account/artworks")
            : pathname === link.href;
        return (
          <Link
            key={link.href}
            href={link.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "whitespace-nowrap border-b-2 px-1 py-3 text-sm font-medium transition-colors",
              active
                ? "border-amber-800 text-stone-900"
                : "border-transparent text-stone-500 hover:text-stone-900",
            )}
          >
            {link.label}
          </Link>
        );
      })}
    </nav>
  );
}
