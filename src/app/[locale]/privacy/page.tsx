import type { Metadata } from "next";
import { setRequestLocale } from "next-intl/server";
import { PRIVACY_UPDATED, privacyPolicies } from "@/content/privacy";
import type { Locale } from "@/i18n/routing";
import { COMPANY } from "@/lib/company";

type Props = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { locale } = await params;
  const policy = privacyPolicies[locale as Locale] ?? privacyPolicies.en;
  return { title: `${policy.title} - Artlyo`, description: policy.intro };
}

const LINKS: Record<string, string> = {
  [COMPANY.email]: `mailto:${COMPANY.email}`,
  "www.dvi.gov.lv": "https://www.dvi.gov.lv",
  "Google API Services User Data Policy":
    "https://developers.google.com/terms/api-services-user-data-policy",
};
const LINK_PATTERN = new RegExp(
  `(${Object.keys(LINKS).map((text) => text.replaceAll(".", "\\.")).join("|")})`,
);

function RichText({ children }: { children: string }) {
  return children.split(LINK_PATTERN).map((part, index) =>
    LINKS[part] ? (
      <a key={index} href={LINKS[part]} className="font-medium text-amber-900 hover:underline">
        {part}
      </a>
    ) : (
      part
    ),
  );
}

export default async function PrivacyPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const policy = privacyPolicies[locale as Locale] ?? privacyPolicies.en;
  const updated = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(
    PRIVACY_UPDATED,
  );

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <h1 className="font-serif text-4xl text-stone-900 sm:text-5xl">{policy.title}</h1>
      <p className="mt-4 text-sm text-stone-500">
        {policy.updated}: {updated}
      </p>
      <p className="mt-6 text-lg leading-relaxed text-stone-600">{policy.intro}</p>

      {policy.sections.map((section) => (
        <section key={section.title} className="mt-12 border-t border-stone-200 pt-10">
          <h2 className="font-serif text-2xl text-stone-900">{section.title}</h2>
          {section.intro && (
            <p className="mt-4 leading-relaxed text-stone-600">
              <RichText>{section.intro}</RichText>
            </p>
          )}
          {section.items && (
            <dl className="mt-6 space-y-4">
              {section.items.map(([term, text]) => (
                <div key={term} className="gap-6 sm:grid sm:grid-cols-[11rem_1fr]">
                  <dt className="font-medium text-stone-900">{term}</dt>
                  <dd className="mt-1 leading-relaxed text-stone-600 sm:mt-0">
                    <RichText>{text}</RichText>
                  </dd>
                </div>
              ))}
            </dl>
          )}
          {section.outro?.map((paragraph) => (
            <p key={paragraph} className="mt-6 leading-relaxed text-stone-600">
              <RichText>{paragraph}</RichText>
            </p>
          ))}
        </section>
      ))}
    </article>
  );
}
