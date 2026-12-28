"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Truck } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { markShipped } from "@/lib/actions/orders";
import { FormField } from "./FormField";

export function ShipForm({ orderId }: { orderId: string }) {
  const t = useTranslations("sales");
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(async () => {
      const result = await markShipped(
        orderId,
        String(formData.get("carrier")),
        String(formData.get("tracking")),
      ).catch(() => ({ ok: false }));
      setFailed(!result.ok);
    });
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 border-t border-stone-100 pt-5">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField htmlFor={`carrier-${orderId}`} label={t("carrier")}>
          <Input id={`carrier-${orderId}`} name="carrier" required maxLength={60} placeholder="DHL" />
        </FormField>
        <FormField htmlFor={`tracking-${orderId}`} label={t("tracking")}>
          <Input id={`tracking-${orderId}`} name="tracking" maxLength={300} />
        </FormField>
      </div>
      <Button type="submit" size="sm" className="mt-4" disabled={pending}>
        <Truck className="h-4 w-4" />
        {t("ship")}
      </Button>
      {failed && (
        <p role="alert" className="mt-3 text-sm text-red-600">
          {t("error")}
        </p>
      )}
    </form>
  );
}
