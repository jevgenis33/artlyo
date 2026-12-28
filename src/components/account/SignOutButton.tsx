"use client";

import { useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { LogOut } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { getBrowserSupabase } from "@/lib/supabase/browser";

export function SignOutButton() {
  const t = useTranslations("account");
  const locale = useLocale();
  const [pending, setPending] = useState(false);

  async function handleClick() {
    setPending(true);
    await getBrowserSupabase().auth.signOut({ scope: "local" });
    // A full page load also clears private pages kept in the browser's memory.
    window.location.assign(`/${locale}`);
  }

  return (
    <Button variant="ghost" size="sm" onClick={handleClick} disabled={pending}>
      <LogOut className="h-4 w-4" />
      {t("signOut")}
    </Button>
  );
}
