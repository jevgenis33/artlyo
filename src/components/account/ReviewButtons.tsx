"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Check, X } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { setArtistStatus } from "@/lib/actions/artist";
import type { ArtistStatus } from "@/lib/supabase/types";

export function ReviewButtons({ artistId, status }: { artistId: string; status: ArtistStatus }) {
  const t = useTranslations("account");
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function change(next: ArtistStatus) {
    startTransition(async () => {
      const result = await setArtistStatus(artistId, next);
      setFailed(result.status === "failed");
    });
  }

  return (
    <div className="flex flex-wrap items-center gap-2">
      {status !== "approved" && (
        <Button size="sm" disabled={pending} onClick={() => change("approved")}>
          <Check className="h-4 w-4" />
          {t("approve")}
        </Button>
      )}
      {status !== "rejected" && (
        <Button size="sm" variant="outline" disabled={pending} onClick={() => change("rejected")}>
          <X className="h-4 w-4" />
          {t("reject")}
        </Button>
      )}
      {failed && (
        <p role="alert" className="text-sm text-red-600">
          {t("errorSave")}
        </p>
      )}
    </div>
  );
}
