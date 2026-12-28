"use client";

import { useEffect } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";

export default function ErrorPage({
  error,
  unstable_retry,
}: {
  error: Error & { digest?: string };
  unstable_retry: () => void;
}) {
  const t = useTranslations("error");

  useEffect(() => {
    console.error(error);
  }, [error]);

  return (
    <div className="mx-auto max-w-xl px-4 py-24 text-center">
      <h1 className="font-serif text-3xl text-stone-900">{t("title")}</h1>
      <p className="mt-4 text-stone-600">{t("description")}</p>
      <Button className="mt-8" onClick={() => unstable_retry()}>
        {t("retry")}
      </Button>
    </div>
  );
}
