import { setRequestLocale, getTranslations } from "next-intl/server";
import { ExploreGrid } from "@/components/explore/ExploreGrid";
import { listArtworks } from "@/lib/data/catalog";

type Props = { params: Promise<{ locale: string }> };

export const revalidate = 60;

export default async function ExplorePage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("explore");
  const artworks = await listArtworks();

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
      <h1 className="font-serif text-4xl text-stone-900">{t("title")}</h1>
      <p className="mt-2 text-stone-600">{t("subtitle", { count: artworks.length })}</p>
      <div className="mt-10">
        <ExploreGrid artworks={artworks} />
      </div>
    </div>
  );
}
