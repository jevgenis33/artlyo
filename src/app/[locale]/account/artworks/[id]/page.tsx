import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { requireArtist } from "@/lib/auth/artist";
import type { ArtworkRow } from "@/lib/supabase/types";
import { ArtworkForm } from "@/components/account/ArtworkForm";

type Props = { params: Promise<{ locale: string; id: string }> };

export default async function EditArtworkPage({ params }: Props) {
  const { locale, id } = await params;
  setRequestLocale(locale);
  const { supabase, profile } = await requireArtist(locale);
  const t = await getTranslations("account");

  const { data, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("id", id)
    .eq("artist_id", profile.id)
    .maybeSingle();
  // 22P02: the address doesn't contain a valid artwork ID.
  if (error && error.code !== "22P02") {
    throw new Error(`Could not load artwork: ${error.message}`);
  }
  if (!data) notFound();

  return (
    <>
      <h2 className="mb-6 font-serif text-2xl text-stone-900">{t("editWork")}</h2>
      <ArtworkForm userId={profile.id} artwork={data as ArtworkRow} />
    </>
  );
}
