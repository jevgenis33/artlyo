import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { getTranslations, setRequestLocale } from "next-intl/server";
import { Link } from "@/i18n/navigation";
import { OrderActions } from "@/components/order/OrderActions";
import { RefreshWhilePending } from "@/components/order/RefreshWhilePending";
import { Badge } from "@/components/ui/Badge";
import { COMPANY } from "@/lib/company";
import { addressLines, formatCents, formatDay, orderNumber } from "@/lib/payments/format";
import { fulfillSession, getOrderByToken } from "@/lib/payments/orders";
import { canConfirmDelivery, canReportProblem, canWithdraw } from "@/lib/payments/rules";
import { paymentsEnabled } from "@/lib/payments/stripe";

type Props = { params: Promise<{ locale: string; token: string }> };

export const dynamic = "force-dynamic";

// The address contains the order's secret, so it must not leak to search engines or other sites.
export const metadata: Metadata = { robots: { index: false }, referrer: "no-referrer" };

async function loadOrder(token: string) {
  const order = await getOrderByToken(token);
  if (order?.status !== "pending" || !order.stripe_session_id) return order;
  // The buyer can arrive here before Stripe's own message does.
  try {
    await fulfillSession(order.stripe_session_id);
  } catch (error) {
    console.error("Could not check payment:", error);
  }
  return getOrderByToken(token);
}

export default async function OrderPage({ params }: Props) {
  const { locale, token } = await params;
  setRequestLocale(locale);
  if (!paymentsEnabled) notFound();
  const order = await loadOrder(token);
  if (!order) notFound();

  const t = await getTranslations("order");
  const money = (cents: number) => formatCents(cents, locale);

  if (order.status === "pending" || order.status === "expired") {
    const isPending = order.status === "pending";
    return (
      <div className="mx-auto max-w-2xl px-4 py-20 text-center sm:px-6">
        {isPending && <RefreshWhilePending />}
        <h1 className="font-serif text-3xl text-stone-900">
          {t(isPending ? "pendingTitle" : "expiredTitle")}
        </h1>
        <p className="mt-4 text-stone-600">{t(isPending ? "pendingDesc" : "expiredDesc")}</p>
        <Link href="/explore" className="mt-8 inline-block font-medium text-amber-900 hover:underline">
          {t("explore")}
        </Link>
      </div>
    );
  }

  const step = {
    paid: t("statusPaid", { artist: order.artist_name }),
    shipped: order.delivered_at
      ? t("statusDelivered", { date: order.release_at ? formatDay(order.release_at, locale) : "" })
      : t("statusShipped"),
    releasing: t("statusCompleted"),
    completed: t("statusCompleted"),
    refunding: t("statusRefunding"),
    refunded: t("statusRefunded"),
  }[order.status];
  const isOpenIssue = order.issue !== null && order.issue !== "payout_failed";
  const trackingIsLink = /^https?:\/\//i.test(order.tracking);

  const rows: [string, React.ReactNode][] = [
    [t("seller"), `${order.artist_name}\n${order.seller_details || t("privateSeller")}`],
    [t("price"), money(order.item_amount)],
    [t("shipping"), money(order.shipping_amount)],
    [t("total"), money(order.total_amount)],
    [t("address"), addressLines(order.shipping_address, locale).join("\n")],
  ];
  if (order.carrier) rows.push([t("carrier"), order.carrier]);
  if (order.tracking) {
    rows.push([
      t("tracking"),
      trackingIsLink ? (
        <a
          key="tracking"
          href={order.tracking}
          target="_blank"
          rel="noopener noreferrer"
          className="break-all text-amber-900 hover:underline"
        >
          {order.tracking}
        </a>
      ) : (
        order.tracking
      ),
    ]);
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-12 sm:px-6 sm:py-16">
      <p className="text-sm text-stone-500">
        {t("number", { number: orderNumber(order.number) })}
        {order.paid_at && ` · ${formatDay(order.paid_at, locale)}`}
      </p>
      <h1 className="mt-2 font-serif text-4xl text-stone-900">{order.artwork_title}</h1>
      {!order.livemode && <Badge variant="accent" className="mt-4">{t("test")}</Badge>}

      <p className="mt-6 text-lg text-stone-700">{step}</p>
      {isOpenIssue && (
        <p className="mt-4 rounded-2xl border border-amber-200 bg-amber-50 p-5 text-sm text-amber-900">
          {t(order.issue === "withdrawal" ? "withdrawalOpen" : "issueOpen")}
        </p>
      )}

      <OrderActions
        token={order.token}
        canConfirm={canConfirmDelivery(order)}
        canReport={canReportProblem(order)}
        canWithdraw={canWithdraw(order)}
        details={{
          number: orderNumber(order.number),
          title: order.artwork_title,
          name: order.buyer_name,
          email: order.buyer_email,
        }}
      />

      <dl className="mt-10 divide-y divide-stone-100 rounded-2xl bg-white px-6 py-2 text-sm shadow-sm ring-1 ring-stone-200/60">
        {rows.map(([label, value]) => (
          <div key={label} className="flex justify-between gap-6 py-3">
            <dt className="shrink-0 text-stone-500">{label}</dt>
            <dd className="min-w-0 whitespace-pre-line break-words text-right text-stone-900">{value}</dd>
          </div>
        ))}
      </dl>

      <p className="mt-6 text-sm text-stone-500">
        {t("keepLink")}{" "}
        <a href={`mailto:${COMPANY.email}`} className="text-amber-900 hover:underline">
          {COMPANY.email}
        </a>
        {" · "}
        <a href={COMPANY.phoneHref} className="text-amber-900 hover:underline">
          {COMPANY.phone}
        </a>
        {" · "}
        <Link href="/terms" className="text-amber-900 hover:underline">
          {t("terms")}
        </Link>
      </p>
    </div>
  );
}
