import "server-only";
import { hasLocale } from "next-intl";
import {
  emailTexts,
  sellerEmailTexts,
  type ArtistEmail,
  type BuyerEmail,
  type SellerEmail,
} from "@/content/emails";
import { routing } from "@/i18n/routing";
import { COMPANY } from "@/lib/company";
import { sendEmail } from "@/lib/email";
import { getServiceClient } from "@/lib/supabase/service";
import { AUTO_RELEASE_DAYS, SHIP_WITHIN_DAYS } from "./config";
import { addressLines, formatCents, orderNumber } from "./format";
import { siteUrl } from "./stripe";
import type { OrderRow, SellerAccountRow } from "./types";

// None of these throw: a mail problem must not break a payment.

function textsFor(value: string) {
  const locale = hasLocale(routing.locales, value) ? value : routing.defaultLocale;
  return { locale, texts: emailTexts[locale] };
}

function fill(text: string, order: OrderRow) {
  const values: Record<string, string> = {
    title: order.artwork_title,
    artist: order.artist_name,
    days: String(AUTO_RELEASE_DAYS),
    shipDays: String(SHIP_WITHIN_DAYS),
  };
  return text.replace(/\{(\w+)\}/g, (match, name: string) => values[name] ?? match);
}

const isPresent = (row: [string, string]) => row[1] !== "";

export async function notifyBuyer(kind: BuyerEmail, order: OrderRow) {
  const { locale, texts } = textsFor(order.locale);
  const { labels } = texts;
  const { subject, body } = texts.buyer[kind];
  const money = (cents: number) => formatCents(cents, locale);

  const rows: [string, string][] = [
    [labels.order, orderNumber(order.number)],
    [labels.artwork, order.artwork_title],
  ];
  const paragraphs = [fill(body, order)];

  if (kind === "confirmed") {
    paragraphs.push(order.seller_type === "business" ? texts.businessNote : texts.privateNote);
    rows.push(
      [labels.seller, `${order.artist_name}\n${order.seller_details || labels.privateSeller}`],
      [labels.price, money(order.item_amount)],
      [labels.shipping, money(order.shipping_amount)],
      [labels.total, money(order.total_amount)],
      [labels.address, addressLines(order.shipping_address, locale).join("\n")],
      [labels.terms, `${siteUrl()}/${locale}/terms`],
    );
  }
  if (kind === "shipped") {
    rows.push([labels.carrier, order.carrier], [labels.tracking, order.tracking]);
  }
  if (kind === "withdrawal" || kind === "problem") {
    // The law asks for the content, date and time of a withdrawal in its confirmation.
    const sentAt = new Intl.DateTimeFormat(locale, {
      dateStyle: "long",
      timeStyle: "long",
      timeZone: "Europe/Riga",
    }).format(new Date(order.issue_at ?? Date.now()));
    rows.push([labels.message, order.issue_message], [labels.sentAt, sentAt]);
  }
  if (kind === "refunded") rows.push([labels.total, money(order.total_amount)]);

  sendEmail(order.buyer_email, {
    subject: fill(subject, order),
    paragraphs,
    rows: rows.filter(isPresent),
    button: { label: texts.viewOrder, url: `${siteUrl()}/${locale}/order/${order.token}` },
  });
}

async function findArtistEmail(artistId: string) {
  const { data } = await getServiceClient().auth.admin.getUserById(artistId);
  if (!data.user?.email) console.error(`No email address for artist ${artistId}`);
  return data.user?.email;
}

/** News about the artist's Stripe account. */
export async function notifySeller(kind: SellerEmail, account: SellerAccountRow) {
  const email = await findArtistEmail(account.artist_id);
  if (!email) return;
  const { locale } = textsFor(account.locale);
  const texts = sellerEmailTexts[locale];
  sendEmail(email, {
    subject: texts[kind].subject,
    paragraphs: [texts[kind].body],
    button: { label: texts.button, url: `${siteUrl()}/${locale}/account/payouts` },
  });
}

export async function notifyArtist(kind: ArtistEmail, order: OrderRow) {
  if (!order.artist_id) return;
  const [email, account] = await Promise.all([
    findArtistEmail(order.artist_id),
    getServiceClient()
      .from("seller_accounts")
      .select("locale")
      .eq("stripe_account_id", order.stripe_account_id)
      .maybeSingle(),
  ]);
  if (!email) return;

  const { locale, texts } = textsFor((account.data?.locale as string | undefined) ?? "en");
  const { labels } = texts;
  const { subject, body } = texts.artist[kind];
  const money = (cents: number) => formatCents(cents, locale);

  const rows: [string, string][] = [
    [labels.order, orderNumber(order.number)],
    [labels.artwork, order.artwork_title],
  ];
  if (kind === "sold" || kind === "paid") {
    rows.push(
      [labels.price, money(order.item_amount)],
      [labels.shipping, money(order.shipping_amount)],
      [labels.commission, `−${money(order.commission_amount)}`],
      [labels.youReceive, money(order.artist_amount)],
    );
  }
  if (kind === "sold") {
    rows.push([labels.address, addressLines(order.shipping_address, locale).join("\n")]);
  }

  sendEmail(email, {
    subject: fill(subject, order),
    paragraphs: [fill(body, order)],
    rows: rows.filter(isPresent),
    button: { label: texts.viewSales, url: `${siteUrl()}/${locale}/account/sales` },
  });
}

export async function notifyAdmin(subject: string, order: OrderRow | string) {
  const to = process.env.ADMIN_EMAIL || COMPANY.email;
  const button = { label: "Open orders", url: `${siteUrl()}/en/account/orders` };
  if (typeof order === "string") {
    sendEmail(to, { subject, paragraphs: [order], button });
    return;
  }
  sendEmail(to, {
    subject: `${subject}: ${orderNumber(order.number)}${order.livemode ? "" : " (test)"}`,
    paragraphs: [`${order.artwork_title} by ${order.artist_name}`],
    rows: (
      [
        ["Total", formatCents(order.total_amount, "en")],
        ["Commission", formatCents(order.commission_amount, "en")],
        ["Buyer", `${order.buyer_name}, ${order.buyer_email}`],
        ["Message", order.issue_message],
      ] as [string, string][]
    ).filter(isPresent),
    button,
  });
}
