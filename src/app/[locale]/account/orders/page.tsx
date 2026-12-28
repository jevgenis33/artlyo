import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { AdminOrderButtons } from "@/components/account/AdminOrderButtons";
import { Badge } from "@/components/ui/Badge";
import { requireArtist } from "@/lib/auth/artist";
import { SHIP_WITHIN_DAYS } from "@/lib/payments/config";
import { formatCents, formatDay, orderNumber } from "@/lib/payments/format";
import { isLiveMode, paymentsEnabled } from "@/lib/payments/stripe";
import type { OrderRow } from "@/lib/payments/types";
import { getServiceClient } from "@/lib/supabase/service";

type Props = { params: Promise<{ locale: string }> };

export default async function OrdersPage({ params }: Props) {
  const { locale } = await params;
  setRequestLocale(locale);
  const { isAdmin } = await requireArtist(locale);
  if (!isAdmin || !paymentsEnabled) notFound();
  const t = await getTranslations("sales");

  const { data, error } = await getServiceClient()
    .from("orders")
    .select("*")
    .eq("livemode", isLiveMode)
    .not("status", "in", "(pending,expired)")
    .order("created_at", { ascending: false })
    .limit(500);
  if (error) throw new Error(`Could not load orders: ${error.message}`);
  // Orders that need a decision come first.
  const orders = (data as OrderRow[]).sort((a, b) => Number(!!b.issue) - Number(!!a.issue));

  const lateBefore = new Date();
  lateBefore.setDate(lateBefore.getDate() - SHIP_WITHIN_DAYS);

  return (
    <div className="max-w-3xl">
      <p className="text-stone-600">{t(orders.length ? "adminDesc" : "adminEmpty")}</p>
      <ul className="mt-6 space-y-4">
        {orders.map((order) => {
          const isLate =
            order.status === "paid" && order.paid_at && new Date(order.paid_at) < lateBefore;
          return (
            <li
              key={order.id}
              className="rounded-2xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60"
            >
              <div className="flex flex-wrap items-center gap-3">
                <h2 className="font-serif text-xl text-stone-900">{order.artwork_title}</h2>
                <Badge>{t(`status_${order.status}`)}</Badge>
                {isLate && <Badge variant="accent">{t("late")}</Badge>}
                {order.status === "shipped" && order.delivered_at && (
                  <Badge variant="accent">{t("status_delivered")}</Badge>
                )}
                {!order.livemode && <Badge variant="outline">Test</Badge>}
              </div>
              <p className="mt-1 break-words text-sm text-stone-500">
                {orderNumber(order.number)}
                {order.paid_at && ` · ${formatDay(order.paid_at, locale)}`} · {order.artist_name}
              </p>
              <p className="mt-1 break-words text-sm text-stone-500">
                {order.buyer_name} · {order.buyer_email}
              </p>
              <p className="mt-3 text-sm text-stone-700">
                {t("adminAmounts", {
                  total: formatCents(order.total_amount, locale),
                  artist: formatCents(order.artist_amount, locale),
                  commission: formatCents(order.commission_amount, locale),
                })}
              </p>
              {order.issue && (
                <div className="mt-4 rounded-xl bg-amber-50 p-4 text-sm text-amber-900">
                  <p className="font-medium">{t(`issue_${order.issue}`)}</p>
                  {order.issue_message && (
                    <p className="mt-1 whitespace-pre-line break-words">{order.issue_message}</p>
                  )}
                </div>
              )}
              <AdminOrderButtons
                orderId={order.id}
                status={order.status}
                issue={order.issue}
                delivered={order.delivered_at !== null}
              />
            </li>
          );
        })}
      </ul>
    </div>
  );
}
