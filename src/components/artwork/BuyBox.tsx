import { getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import type { Artist, Artwork } from "@/lib/types";
import { formatPrice } from "@/lib/utils";
import { BuyButton } from "./BuyButton";

/** Price, seller details and the buy button. Shown only for artworks that can be bought online. */
export async function BuyBox({
  artwork,
  artist,
  locale,
}: {
  artwork: Artwork;
  artist: Artist;
  locale: string;
}) {
  const t = await getTranslations("checkout");
  const shipping = artwork.shippingPrice ?? 0;
  const isBusiness = artist.seller?.type === "business";

  return (
    <section className="mt-10 rounded-2xl border border-stone-200 bg-white p-6 shadow-sm">
      <h2 className="font-serif text-xl text-stone-900">{t("title")}</h2>
      <dl className="mt-4 space-y-2 text-sm">
        <div className="flex justify-between gap-4">
          <dt className="text-stone-500">{t("price")}</dt>
          <dd className="text-stone-900">{formatPrice(artwork.price, locale)}</dd>
        </div>
        <div className="flex justify-between gap-4">
          <dt className="text-stone-500">{t("shipping")}</dt>
          <dd className="text-stone-900">
            {shipping === 0 ? t("free") : formatPrice(shipping, locale)}
          </dd>
        </div>
        <div className="flex justify-between gap-4 border-t border-stone-100 pt-2 text-base font-medium">
          <dt>{t("total")}</dt>
          <dd>{formatPrice(artwork.price + shipping, locale)}</dd>
        </div>
      </dl>

      <BuyButton artworkId={artwork.id} artworkSlug={artwork.slug} />

      <div className="mt-5 space-y-2 text-xs leading-relaxed text-stone-500">
        <p>{t("protection")}</p>
        <p>
          {isBusiness
            ? t("sellerBusiness", { details: artist.seller?.details ?? "" })
            : t("sellerPrivate", { name: artist.name })}
        </p>
        <p>
          {t.rich("termsNote", {
            link: (chunks) => (
              <Link href="/terms" className="underline hover:text-stone-900">
                {chunks}
              </Link>
            ),
          })}
        </p>
      </div>
    </section>
  );
}
