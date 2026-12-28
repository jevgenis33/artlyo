import { getTranslations, setRequestLocale } from "next-intl/server";
import { requireArtist } from "@/lib/auth/artist";
import { ArtworkForm } from "@/components/account/ArtworkForm";

type Props = { params: Promise<{ locale: string }> };

export default async function NewArtworkPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { profile } = await requireArtist(locale);
  const t = await getTranslations("account");

  return (
    <>
      <h2 className="mb-6 font-serif text-2xl text-stone-900">{t("addWork")}</h2>
      <ArtworkForm userId={profile.id} />
    </>
  );
}
