"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Label, Textarea } from "@/components/ui/Input";
import {
  confirmDelivery,
  reportProblem,
  withdrawFromPurchase,
  type OrderResult,
} from "@/lib/actions/orders";

type Panel = "confirm" | "report" | "withdraw";

export function OrderActions({
  token,
  canConfirm,
  canReport,
  canWithdraw,
  details,
}: {
  token: string;
  canConfirm: boolean;
  canReport: boolean;
  canWithdraw: boolean;
  details: { number: string; title: string; name: string; email: string };
}) {
  const t = useTranslations("order");
  const [open, setOpen] = useState<Panel | null>(null);
  const [message, setMessage] = useState("");
  const [failed, setFailed] = useState(false);
  const [pending, startTransition] = useTransition();

  if (!canConfirm && !canReport && !canWithdraw) return null;

  function show(panel: Panel) {
    setOpen(open === panel ? null : panel);
    setMessage("");
    setFailed(false);
  }

  function submit(action: () => Promise<OrderResult>) {
    startTransition(async () => {
      const result = await action().catch(() => ({ ok: false }));
      setFailed(!result.ok);
      if (result.ok) setOpen(null);
    });
  }

  const messageField = (label: string) => (
    <div className="mt-4">
      <Label htmlFor="order-message">{label}</Label>
      <Textarea
        id="order-message"
        maxLength={2000}
        value={message}
        onChange={(event) => setMessage(event.target.value)}
      />
    </div>
  );

  return (
    <div className="mt-8">
      <div className="flex flex-wrap gap-3">
        {canConfirm && (
          <Button onClick={() => show("confirm")} aria-expanded={open === "confirm"}>
            <Check className="h-4 w-4" />
            {t("confirm")}
          </Button>
        )}
        {canReport && (
          <Button variant="outline" onClick={() => show("report")} aria-expanded={open === "report"}>
            {t("report")}
          </Button>
        )}
        {canWithdraw && (
          <Button
            variant="outline"
            onClick={() => show("withdraw")}
            aria-expanded={open === "withdraw"}
          >
            {t("withdraw")}
          </Button>
        )}
      </div>

      {open && (
        <div className="mt-4 rounded-2xl border border-stone-200 bg-white p-6">
          {open === "confirm" && (
            <>
              <p className="text-sm text-stone-700">{t("confirmDesc")}</p>
              <Button
                className="mt-4"
                disabled={pending}
                onClick={() => submit(() => confirmDelivery(token))}
              >
                {t("confirmYes")}
              </Button>
            </>
          )}
          {open === "report" && (
            <>
              <p className="text-sm text-stone-700">{t("reportDesc")}</p>
              {messageField(t("reportMessage"))}
              <Button
                className="mt-4"
                disabled={pending || !message.trim()}
                onClick={() => submit(() => reportProblem(token, message))}
              >
                {t("reportSend")}
              </Button>
            </>
          )}
          {open === "withdraw" && (
            <>
              <p className="text-sm text-stone-700">{t("withdrawDesc", details)}</p>
              {messageField(t("withdrawMessage"))}
              <Button
                className="mt-4"
                disabled={pending}
                onClick={() => submit(() => withdrawFromPurchase(token, message))}
              >
                {t("withdrawConfirm")}
              </Button>
            </>
          )}
          {failed && (
            <p role="alert" className="mt-3 text-sm text-red-600">
              {t("error")}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
