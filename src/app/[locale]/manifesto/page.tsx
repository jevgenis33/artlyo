import { setRequestLocale, getTranslations } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { Logo } from "@/components/brand/Logo";

type Props = { params: Promise<{ locale: string }> };

export default async function ManifestoPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("manifesto");

  const paragraphs = [t("p1"), t("p2"), t("p3"), t("p4"), t("p5"), t("p6")];

  return (
    <div>
      <section className="relative overflow-hidden bg-stone-950 px-4 py-20 text-white sm:px-6 sm:py-28 lg:px-8">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,_var(--tw-gradient-stops))] from-amber-900/30 via-stone-950 to-stone-950" />
        <div className="relative mx-auto flex max-w-3xl flex-col items-center text-center">
          <Logo size="hero" variant="light" />
          <div className="mt-10 h-px w-16 bg-gradient-to-r from-transparent via-amber-500/60 to-transparent" />
          <h1 className="mt-10 font-serif text-4xl tracking-tight sm:text-5xl md:text-6xl">
            {t("title")}
          </h1>
          <p className="mt-6 max-w-xl text-base text-stone-300 sm:text-lg">
            {t("lead")}
          </p>
        </div>
      </section>

      <article className="mx-auto max-w-3xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="space-y-8">
          {paragraphs.map((paragraph, index) => (
            <p
              key={index}
              className="text-lg leading-relaxed text-stone-600"
            >
              {paragraph}
            </p>
          ))}
        </div>

        <blockquote className="mt-16 border-l-4 border-amber-800 pl-6">
          <p className="font-serif text-2xl leading-snug text-stone-900 sm:text-3xl">
            {t("tagline")}
          </p>
          <p className="mt-4 text-sm font-medium uppercase tracking-[0.3em] text-amber-900">
            Art loves you
          </p>
        </blockquote>

        <div className="mt-16 flex flex-wrap gap-4 border-t border-stone-200 pt-10">
          <Link
            href="/explore"
            className="rounded-full bg-stone-900 px-6 py-3 text-sm font-medium text-white transition-colors hover:bg-stone-800"
          >
            {t("exploreCta")}
          </Link>
          <Link
            href="/sell"
            className="rounded-full border border-stone-300 px-6 py-3 text-sm font-medium text-stone-700 transition-colors hover:bg-stone-50"
          >
            {t("sellCta")}
          </Link>
        </div>
      </article>
    </div>
  );
}
