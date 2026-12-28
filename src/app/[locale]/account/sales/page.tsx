import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Package } from "lucide-react";
import { ShipForm } from "@/components/account/ShipForm";
import { Badge } from "@/components/ui/Badge";
import { requireArtist } from "@/lib/auth/artist";
import { addressLines, formatCents, formatDay, orderNumber } from "@/lib/payments/format";
import { isLiveMode, paymentsEnabled } from "@/lib/payments/stripe";
import type { OrderRow } from "@/lib/payments/types";
import { getServiceClient } from "@/lib/supabase/service";

type Props = { params: Promise<{ locale: string }> };

export default async function SalesPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { profile } = await requireArtist(locale);
  if (!paymentsEnabled) notFound();
  const t = await getTranslations("sales");

  const { data, error } = await getServiceClient()
    .from("orders")
    .select("*")
    .eq("artist_id", profile.id)
    .eq("livemode", isLiveMode)
    .not("status", "in", "(pending,expired)")
    .order("created_at", { ascending: false })
    .limit(200);
  if (error) throw new Error(`Could not load sales: ${error.message}`);
  const orders = data as OrderRow[];

  if (orders.length === 0) {
    return (
      <div className="rounded-3xl border border-dashed border-stone-300 bg-white px-6 py-20 text-center">
        <Package className="mx-auto h-10 w-10 text-amber-800" />
        <h2 className="mt-4 font-serif text-2xl text-stone-900">{t("emptyTitle")}</h2>
        <p className="mx-auto mt-2 max-w-md text-stone-600">{t("emptyDesc")}</p>
      </div>
    );
  }

  return (
    <ul className="max-w-3xl space-y-4">
      {orders.map((order) => {
        const onHold = order.issue !== null;
        return (
          <li key={order.id} className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60">
            <div className="flex flex-wrap items-center gap-3">
              <h2 className="font-serif text-xl text-stone-900">{order.artwork_title}</h2>
              <Badge variant={order.status === "paid" ? "accent" : "default"}>
                {t(`status_${order.status}`)}
              </Badge>
              {!order.livemode && <Badge variant="outline">Test</Badge>}
            </div>
            <p className="mt-1 text-sm text-stone-500">
              {orderNumber(order.number)}
              {order.paid_at && ` · ${formatDay(order.paid_at, locale)}`}
            </p>

            <p className="mt-4 text-sm text-stone-700">
              {t("amounts", {
                price: formatCents(order.item_amount, locale),
                shipping: formatCents(order.shipping_amount, locale),
                commission: formatCents(order.commission_amount, locale),
              })}
              <span className="mt-1 block font-medium text-stone-900">
                {t("youReceive", { amount: formatCents(order.artist_amount, locale) })}
              </span>
            </p>

            {onHold && (
              <p className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">{t("onHold")}</p>
            )}
            {order.status === "shipped" && !onHold && !order.delivered_at && (
              <p className="mt-4 text-sm text-stone-600">{t("waitingDelivery")}</p>
            )}
            {order.status === "shipped" && !onHold && order.delivered_at && order.release_at && (
              <p className="mt-4 text-sm text-stone-600">
                {t("waiting", { date: formatDay(order.release_at, locale) })}
              </p>
            )}

            {(order.status === "paid" || order.status === "shipped") && (
              <address className="mt-4 whitespace-pre-line rounded-xl bg-stone-50 p-4 text-sm not-italic text-stone-800">
                {[...addressLines(order.shipping_address, locale), order.buyer_phone]
                  .filter(Boolean)
                  .join("\n")}
              </address>
            )}
            {order.status === "paid" && !onHold && <ShipForm orderId={order.id} />}
          </li>
        );
      })}
    </ul>
  );
}
