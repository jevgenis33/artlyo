import Image from "next/image";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { EyeOff, ImagePlus, Plus } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { requireArtist } from "@/lib/auth/artist";
import { mediaUrl } from "@/lib/supabase/config";
import type { ArtworkRow } from "@/lib/supabase/types";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui/Badge";

type Props = { params: Promise<{ locale: string }> };

export default async function MyWorksPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { supabase, profile } = await requireArtist(locale);
  const t = await getTranslations("account");
  const tArtwork = await getTranslations("artwork");

  const { data, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("artist_id", profile.id)
    .order("created_at", { ascending: false });
  if (error) throw new Error(`Could not load artworks: ${error.message}`);
  const works = data as ArtworkRow[];

  if (works.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-20 text-center">
        <ImagePlus className="mx-auto h-10 w-10 text-amber-800" />
        <h2 className="mt-4 font-serif text-2xl text-stone-900">{t("noWorksTitle")}</h2>
        <p className="mx-auto mt-2 max-w-md text-stone-600">{t("noWorksDesc")}</p>
        <Link
          href="/account/artworks/new"
          className="mt-8 inline-flex items-center gap-2 rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white hover:bg-stone-800"
        >
          <Plus className="h-4 w-4" />
          {t("addWork")}
        </Link>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-2 gap-4 sm:gap-6 lg:grid-cols-4">
      <Link
        href="/account/artworks/new"
        className="flex min-h-48 flex-col items-center justify-center gap-3 rounded-2xl border border-dashed border-stone-300 bg-white text-sm font-medium text-stone-700 transition-colors hover:border-amber-800 hover:text-amber-900"
      >
        <Plus className="h-7 w-7" />
        {t("addWork")}
      </Link>
      {works.map((work) => (
        <Link
          key={work.id}
          href={`/account/artworks/${work.id}`}
          className="group overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-stone-200/60 transition-shadow hover:shadow-md"
        >
          <div className="relative aspect-[4/5] bg-stone-100">
            <Image
              src={mediaUrl(work.image_path)}
              alt={work.title}
              fill
              className="object-cover"
              sizes="(max-width: 1024px) 50vw, 25vw"
            />
            <div className="absolute left-3 top-3 flex flex-wrap gap-2">
              {!work.published && (
                <Badge variant="outline" className="gap-1">
                  <EyeOff className="h-3 w-3" />
                  {t("hidden")}
                </Badge>
              )}
              {work.status !== "available" && (
                <Badge variant="outline">{tArtwork(work.status)}</Badge>
              )}
            </div>
          </div>
          <div className="p-4">
            <h3 className="truncate font-serif text-lg text-stone-900 group-hover:text-amber-900">
              {work.title}
            </h3>
            <p className="mt-1 text-sm font-medium text-stone-700">
              {formatPrice(work.price, locale)}
            </p>
          </div>
        </Link>
      ))}
    </div>
  );
}
