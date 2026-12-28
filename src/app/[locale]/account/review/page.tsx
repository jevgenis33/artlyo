import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { requireArtist } from "@/lib/auth/artist";
import { mediaUrl } from "@/lib/supabase/config";
import type { ArtworkRow, ReviewArtistRow } from "@/lib/supabase/types";
import { Badge } from "@/components/ui/Badge";
import { ReviewButtons } from "@/components/account/ReviewButtons";

type Props = { params: Promise<{ locale: string }> };

export default async function ReviewPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { supabase, isAdmin } = await requireArtist(locale);
  if (!isAdmin) notFound();
  const t = await getTranslations("account");

  const [artistsResult, worksResult] = await Promise.all([
    supabase.rpc("list_artists_for_review"),
    supabase
      .from("artworks")
      .select("id, artist_id, title, image_path")
      .order("created_at", { ascending: false }),
  ]);
  const error = artistsResult.error ?? worksResult.error;
  if (error) throw new Error(`Could not load artists: ${error.message}`);

  const artists = artistsResult.data as ReviewArtistRow[];
  const works = worksResult.data as Pick<ArtworkRow, "id" | "artist_id" | "title" | "image_path">[];
  const statusLabel = {
    pending: t("statusPending"),
    approved: t("statusApproved"),
    rejected: t("statusRejected"),
  };

  return (
    <div>
      <p className="max-w-2xl text-stone-600">{t("reviewDesc")}</p>
      <ul className="mt-8 space-y-4">
        {artists.map((artist) => {
          const own = works.filter((work) => work.artist_id === artist.id);
          const links = [
            artist.website,
            artist.instagram && `https://www.instagram.com/${artist.instagram}/`,
          ].filter(Boolean);

          return (
            <li
              key={artist.id}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60"
            >
              <div className="flex flex-wrap items-start justify-between gap-4">
                <div className="min-w-0">
                  <h3 className="flex flex-wrap items-center gap-3 font-serif text-xl text-stone-900">
                    {artist.name}
                    <Badge variant={artist.status === "pending" ? "accent" : "default"}>
                      {statusLabel[artist.status]}
                    </Badge>
                  </h3>
                  <p className="mt-1 break-words text-sm text-stone-500">
                    {[artist.email, artist.location, artist.country].filter(Boolean).join(" · ")}
                  </p>
                </div>
                <ReviewButtons artistId={artist.id} status={artist.status} />
              </div>
              {artist.bio && (
                <p className="mt-4 whitespace-pre-line break-words text-sm text-stone-700">
                  {artist.bio}
                </p>
              )}
              {links.map((link) => (
                <a
                  key={link}
                  href={link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-2 block break-all text-sm text-amber-900 hover:underline"
                >
                  {link}
                </a>
              ))}
              {own.length > 0 && (
                <div className="mt-5 flex flex-wrap gap-3">
                  {own.slice(0, 12).map((work) => (
                    <a
                      key={work.id}
                      href={mediaUrl(work.image_path)}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="relative h-24 w-20 overflow-hidden rounded-lg bg-stone-100"
                    >
                      <Image
                        src={mediaUrl(work.image_path)}
                        alt={work.title}
                        fill
                        className="object-cover"
                        sizes="80px"
                      />
                    </a>
                  ))}
                </div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
