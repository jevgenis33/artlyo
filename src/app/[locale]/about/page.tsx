import Image from "next/image";
import { setRequestLocale, getTranslations } from "next-intl/server";
import { COMPANY } from "@/lib/company";

type Props = { params: Promise<{ locale: string }> };

export default async function AboutPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const t = await getTranslations("about");

  const values = [
    { title: t("value1Title"), desc: t("value1Desc") },
    { title: t("value2Title"), desc: t("value2Desc") },
    { title: t("value3Title"), desc: t("value3Desc") },
  ];

  const goals = [t("goal1"), t("goal2"), t("goal3"), t("goal4")];

  const roadmap = [
    t("roadmap1"),
    t("roadmap2"),
    t("roadmap3"),
    t("roadmap4"),
  ];

  return (
    <div className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
      <p className="text-xs font-medium tracking-[0.35em] text-amber-900 uppercase">
        Art loves you
      </p>
      <p className="mt-3 text-sm font-medium tracking-wide text-stone-500 uppercase">
        {t("eyebrow")}
      </p>
      <h1 className="mt-3 font-serif text-4xl text-stone-900 sm:text-5xl">
        {t("title")}
      </h1>
      <p className="mt-6 text-lg leading-relaxed text-stone-600">
        {t("intro")}
      </p>

      <section className="mt-14">
        <h2 className="font-serif text-2xl text-stone-900">
          {t("missionTitle")}
        </h2>
        <p className="mt-4 leading-relaxed text-stone-600">{t("missionDesc")}</p>
      </section>

      <section className="mt-14 border-t border-stone-200 pt-14">
        <h2 className="font-serif text-2xl text-stone-900">
          {t("founderTitle")}
        </h2>
        <div className="mt-8 flex flex-col gap-8 sm:flex-row sm:items-start">
          <Image
            src="/artists/sergejs-karpenko.png"
            alt={t("founderName")}
            width={160}
            height={160}
            className="mx-auto h-40 w-40 shrink-0 rounded-full object-cover ring-4 ring-stone-100 sm:mx-0"
            priority
          />
          <div>
            <h3 className="font-serif text-xl text-stone-900">
              {t("founderName")}
            </h3>
            <p className="mt-1 text-sm text-amber-900">{t("founderRole")}</p>
            <p className="mt-4 leading-relaxed text-stone-600">
              {t("founderBio1")}
            </p>
            <p className="mt-4 leading-relaxed text-stone-600">
              {t("founderBio2")}
            </p>
            <p className="mt-4 leading-relaxed text-stone-600">
              {t("founderBio3")}
            </p>
          </div>
        </div>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-2xl text-stone-900">{t("goalsTitle")}</h2>
        <p className="mt-4 leading-relaxed text-stone-600">{t("goalsIntro")}</p>
        <ul className="mt-6 space-y-4">
          {goals.map((goal) => (
            <li key={goal} className="flex gap-3 text-stone-600">
              <span
                className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-800"
                aria-hidden
              />
              <span className="leading-relaxed">{goal}</span>
            </li>
          ))}
        </ul>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-2xl text-stone-900">
          {t("valuesTitle")}
        </h2>
        <div className="mt-8 space-y-8">
          {values.map((value) => (
            <div key={value.title}>
              <h3 className="font-medium text-stone-900">{value.title}</h3>
              <p className="mt-2 leading-relaxed text-stone-600">{value.desc}</p>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-14 rounded-2xl bg-gradient-to-br from-stone-100 via-amber-50 to-stone-50 p-8">
        <h2 className="font-serif text-2xl text-stone-900">
          {t("latviaTitle")}
        </h2>
        <p className="mt-4 leading-relaxed text-stone-600">{t("latviaDesc")}</p>
      </section>

      <section className="mt-14">
        <h2 className="font-serif text-2xl text-stone-900">
          {t("roadmapTitle")}
        </h2>
        <ol className="mt-6 list-none space-y-4">
          {roadmap.map((item, i) => (
            <li key={item} className="flex gap-4">
              <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-stone-900 text-sm font-medium text-white">
                {i + 1}
              </span>
              <p className="pt-1 text-stone-600">{item}</p>
            </li>
          ))}
        </ol>
      </section>

      <section className="mt-14 border-t border-stone-200 pt-12">
        <h2 className="font-serif text-2xl text-stone-900">
          {t("contactTitle")}
        </h2>
        <p className="mt-4 text-stone-600">
          {t("contactDesc")}{" "}
          <a
            href={`mailto:${COMPANY.email}`}
            className="font-medium text-amber-900 hover:underline"
          >
            {COMPANY.email}
          </a>
          {" · "}
          <a
            href={COMPANY.phoneHref}
            className="font-medium text-amber-900 hover:underline"
          >
            {COMPANY.phone}
          </a>
        </p>
      </section>
    </div>
  );
}
