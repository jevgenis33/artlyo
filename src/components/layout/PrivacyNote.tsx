import { useTranslations } from "next-intl";
import { Link } from "@/i18n/navigation";

/** Shown wherever visitors give us personal data. */
export function PrivacyNote({ className }: { className?: string }) {
  const t = useTranslations("common");
  return (
    <p className={className ?? "text-xs text-stone-500"}>
      {t.rich("privacyNote", {
        link: (chunks) => (
          <Link href="/privacy" className="underline hover:text-stone-900">
            {chunks}
          </Link>
        ),
      })}
    </p>
  );
}
