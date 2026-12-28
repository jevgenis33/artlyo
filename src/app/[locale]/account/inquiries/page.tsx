import { getTranslations, setRequestLocale } from "next-intl/server";
import { Mail } from "lucide-react";
import { requireArtist } from "@/lib/auth/artist";
import type { InquiryRow } from "@/lib/supabase/types";

type Props = { params: Promise<{ locale: string }> };

export default async function InquiriesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { supabase, profile } = await requireArtist(locale);
  const t = await getTranslations("account");

  const { data, error } = await supabase
    .from("inquiries")
    .select("id, artwork_title, buyer_name, buyer_email, message, created_at")
    .eq("artist_id", profile.id)
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw new Error(`Could not load inquiries: ${error.message}`);
  const inquiries = data as InquiryRow[];

  if (inquiries.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-20 text-center">
        <Mail className="mx-auto h-10 w-10 text-amber-800" />
        <h2 className="mt-4 font-serif text-2xl text-stone-900">{t("noInquiriesTitle")}</h2>
        <p className="mx-auto mt-2 max-w-md text-stone-600">{t("noInquiriesDesc")}</p>
      </div>
    );
  }

  const formatDate = new Intl.DateTimeFormat(locale, { dateStyle: "medium" });

  return (
    <ul className="max-w-3xl space-y-4">
      {inquiries.map((inquiry) => (
        <li
          key={inquiry.id}
          className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60"
        >
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-serif text-lg text-stone-900">{inquiry.artwork_title}</h3>
            <time dateTime={inquiry.created_at} className="text-xs text-stone-500">
              {formatDate.format(new Date(inquiry.created_at))}
            </time>
          </div>
          <p className="mt-1 break-words text-sm text-stone-500">
            {inquiry.buyer_name} · {inquiry.buyer_email}
          </p>
          <p className="mt-4 whitespace-pre-line break-words text-stone-700">{inquiry.message}</p>
          <a
            href={`mailto:${encodeURIComponent(inquiry.buyer_email)}?subject=${encodeURIComponent(`Artlyo: ${inquiry.artwork_title}`)}`}
            className="mt-5 inline-flex h-9 items-center gap-2 rounded-full bg-stone-900 px-4 text-sm font-medium text-white hover:bg-stone-800"
          >
            <Mail className="h-4 w-4" />
            {t("reply")}
          </a>
        </li>
      ))}
    </ul>
  );
}
