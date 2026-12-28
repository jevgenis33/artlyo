"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { manageOrder, type AdminOrderAction } from "@/lib/actions/orders";
import type { OrderIssue, OrderStatus } from "@/lib/payments/types";

export function AdminOrderButtons({
  orderId,
  status,
  issue,
  delivered,
}: {
  orderId: string;
  status: OrderStatus;
  issue: OrderIssue | null;
  delivered: boolean;
}) {
  const t = useTranslations("sales");
  const [pending, startTransition] = useTransition();
  const [failed, setFailed] = useState(false);

  const actions: AdminOrderAction[] = [];
  if (status === "shipped" && !delivered && !issue) actions.push("delivered");
  if (status === "shipped" && delivered) actions.push("pay");
  // A bank dispute is decided in Stripe, not here.
  if (issue && issue !== "dispute" && status !== "refunding") actions.push("clear");
  if (["paid", "shipped", "completed", "refunding"].includes(status) && issue !== "dispute") {
    actions.push("refund");
  }
  if (actions.length === 0) return null;

  function run(action: AdminOrderAction) {
    if (!window.confirm(t(`${action}Confirm`))) return;
    startTransition(async () => {
      const result = await manageOrder(orderId, action).catch(() => ({ ok: false }));
      setFailed(!result.ok);
    });
  }

  return (
    <div className="mt-5 flex flex-wrap items-center gap-2">
      {actions.map((action) => (
        <Button
          key={action}
          size="sm"
          variant="outline"
          disabled={pending}
          onClick={() => run(action)}
          className={action === "refund" ? "text-red-700" : undefined}
        >
          {t(action)}
        </Button>
      ))}
      {failed && (
        <p role="alert" className="text-sm text-red-600">
          {t("adminError")}
        </p>
      )}
    </div>
  );
}
