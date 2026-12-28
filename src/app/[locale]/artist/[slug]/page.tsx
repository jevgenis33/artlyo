import Image from "next/image";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { artists } from "@/lib/data/artists";
import { findArtistPage } from "@/lib/data/catalog";
import { ArtistAvatar } from "@/components/artist/ArtistAvatar";
import { ArtworkCard } from "@/components/artwork/ArtworkCard";
import { Badge } from "@/components/ui/Badge";
import { cn } from "@/lib/utils";
import { AtSign, CheckCircle, Globe, MapPin } from "lucide-react";

type Props = { params: Promise<{ locale: string; slug: string }> };

export const revalidate = 60;

export function generateStaticParams() {
  return artists.map((a) => ({ slug: a.slug }));
}

export default async function ArtistPage({ params }: Props) {
  const { locale, slug } = await params;
  setRequestLocale(locale);

  const page = await findArtistPage(slug);
  if (!page) notFound();

  const { artist, works } = page;
  const t = await getTranslations("artist");
  const tBio = await getTranslations("artistBios");
  const isRegistered = artist.bio !== undefined;
  const place = [artist.location, artist.country].filter(Boolean).join(", ");

  return (
    <div>
      <div className="mx-auto max-w-7xl sm:px-6 sm:pt-6 lg:px-8">
        {/* Same shape as the preview in ProfileForm, so artists see the real crop. */}
        <div
          className={cn(
            "relative aspect-[5/2] overflow-hidden sm:aspect-[4/1] sm:rounded-3xl",
            !artist.bannerUrl && "bg-gradient-to-br from-amber-900 to-stone-900",
          )}
        >
          {artist.bannerUrl && (
            <Image
              src={artist.bannerUrl}
              alt=""
              fill
              className="object-cover"
              sizes="(min-width: 1280px) 1216px, 100vw"
            />
          )}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="relative -mt-16 flex flex-col items-center text-center sm:-mt-20">
          <ArtistAvatar
            name={artist.name}
            url={artist.avatarUrl}
            sizes="128px"
            className="h-32 w-32 text-4xl ring-4 ring-white"
          />
          <h1 className="mt-4 font-serif text-3xl text-stone-900 sm:text-4xl">
            {artist.name}
          </h1>
          {place && (
            <p className="mt-2 flex items-center gap-1 text-stone-600">
              <MapPin className="h-4 w-4" />
              {t("location")} {place}
            </p>
          )}
          {artist.verified && (
            <Badge variant="accent" className="mt-3 gap-1">
              <CheckCircle className="h-3 w-3" />
              {t("verified")}
            </Badge>
          )}
          <p className="mt-6 max-w-2xl whitespace-pre-line text-stone-600">
            {isRegistered ? artist.bio : tBio(slug)}
          </p>
          {isRegistered && (artist.website || artist.instagram) && (
            <div className="mt-6 flex flex-wrap justify-center gap-6 text-sm font-medium text-amber-900">
              {artist.website && (
                <a
                  href={artist.website}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-center gap-1.5 hover:underline"
                >
                  <Globe className="h-4 w-4" />
                  {new URL(artist.website).hostname.replace(/^www\./, "")}
                </a>
              )}
              {artist.instagram && (
                <a
                  href={`https://www.instagram.com/${artist.instagram}/`}
                  target="_blank"
                  rel="noopener noreferrer nofollow"
                  className="flex items-center gap-1 hover:underline"
                >
                  <AtSign className="h-4 w-4" />
                  {artist.instagram}
                </a>
              )}
            </div>
          )}
        </div>

        <section className="mt-16 pb-16">
          <h2 className="font-serif text-2xl text-stone-900">
            {t("works")}{" "}
            <span className="text-lg font-sans text-stone-500">
              ({t("worksCount", { count: works.length })})
            </span>
          </h2>
          <div className="mt-8 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {works.map((artwork) => (
              <ArtworkCard key={artwork.id} artwork={artwork} />
            ))}
          </div>
        </section>
      </div>
    </div>
  );
}
