import Image from "next/image";
import { COMPANY } from "@/lib/company";
import type { PrivacyPolicy } from "@/content/privacy/types";

const LINKS: Record<string, string> = {
  [COMPANY.email]: `mailto:${COMPANY.email}`,
  [COMPANY.phone]: COMPANY.phoneHref,
  "www.dvi.gov.lv": "https://www.dvi.gov.lv",
  "www.ptac.gov.lv": "https://www.ptac.gov.lv",
  "Google API Services User Data Policy":
    "https://developers.google.com/terms/api-services-user-data-policy",
};
const LINK_PATTERN = new RegExp(
  `(${Object.keys(LINKS).map((text) => text.replace(/[.*+?^${}()|[\]\\]/g, "\\$&")).join("|")})`,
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

/** Layout shared by the privacy policy and the terms of sale. */
export function PolicyArticle({
  policy,
  updated,
  locale,
}: {
  policy: PrivacyPolicy;
  updated: Date;
  locale: string;
}) {
  const date = new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "UTC" }).format(updated);

  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 sm:py-16 lg:px-8">
      <div className="flex items-start gap-4 sm:gap-5">
        <Image
          src="/brand/docs-mark.png"
          alt="Artlyo"
          width={756}
          height={749}
          className="mt-1 h-14 w-14 shrink-0 sm:h-16 sm:w-16"
          priority
        />
        <div>
          <h1 className="font-serif text-4xl text-stone-900 sm:text-5xl">{policy.title}</h1>
          <p className="mt-3 text-sm text-stone-500">
            {policy.updated}: {date}
          </p>
        </div>
      </div>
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
