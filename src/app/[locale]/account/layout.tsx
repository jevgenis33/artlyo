import type { Metadata } from "next";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Clock, ExternalLink, Info } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { requireArtist } from "@/lib/auth/artist";
import { paymentsEnabled } from "@/lib/payments/stripe";
import { mediaUrl } from "@/lib/supabase/config";
import { ArtistAvatar } from "@/components/artist/ArtistAvatar";
import { AccountNav } from "@/components/account/AccountNav";
import { SignOutButton } from "@/components/account/SignOutButton";

type Props = {
  children: React.ReactNode;
  params: Promise<{ locale: string }>;
};

export const metadata: Metadata = { robots: { index: false } };

export default async function AccountLayout({ children, params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { profile, email, isAdmin } = await requireArtist(locale);
  const t = await getTranslations("account");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <div className="flex flex-wrap items-center gap-5">
        <ArtistAvatar
          name={profile.name}
          url={profile.avatar_path && mediaUrl(profile.avatar_path)}
          sizes="80px"
          className="h-20 w-20 text-2xl"
        />
        <div className="min-w-0 flex-1">
          <h1 className="truncate font-serif text-3xl text-stone-900">{profile.name}</h1>
          <p className="mt-1 truncate text-sm text-stone-500">{email}</p>
        </div>
        <div className="flex items-center gap-2">
          {profile.status === "approved" && (
            <Link
              href={`/artist/${profile.slug}`}
              className="flex h-9 items-center gap-2 rounded-full border border-stone-300 bg-white px-4 text-sm font-medium text-stone-900 hover:bg-stone-50"
            >
              <ExternalLink className="h-4 w-4" />
              {t("viewPublic")}
            </Link>
          )}
          <SignOutButton />
        </div>
      </div>

      {profile.status === "pending" && (
        <div className="mt-8 flex gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-amber-900">
          <Clock className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-medium">{t("pendingTitle")}</p>
            <p className="mt-1 text-sm">{t("pendingDesc")}</p>
          </div>
        </div>
      )}
      {profile.status === "rejected" && (
        <div className="mt-8 flex gap-3 rounded-2xl border border-stone-300 bg-stone-100 p-5 text-stone-800">
          <Info className="mt-0.5 h-5 w-5 shrink-0" />
          <div>
            <p className="font-medium">{t("rejectedTitle")}</p>
            <p className="mt-1 text-sm">{t("rejectedDesc")}</p>
          </div>
        </div>
      )}

      <div className="mt-8">
        <AccountNav isAdmin={isAdmin} payments={paymentsEnabled} />
      </div>
      <div className="mt-8">{children}</div>
    </div>
  );
}
