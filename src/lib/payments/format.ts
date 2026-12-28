import type { ShippingAddress } from "./types";

export function formatCents(cents: number, locale: string) {
  return new Intl.NumberFormat(locale, { style: "currency", currency: "EUR" }).format(cents / 100);
}

export function formatDay(value: string, locale: string) {
  return new Intl.DateTimeFormat(locale, { dateStyle: "long", timeZone: "Europe/Riga" }).format(
    new Date(value),
  );
}

export function orderNumber(number: number) {
  return `AR-${number}`;
}

export function addressLines(address: ShippingAddress | null, locale: string) {
  if (!address) return [];
  const country =
    address.country && new Intl.DisplayNames([locale], { type: "region" }).of(address.country);
  return [
    address.name,
    address.line1,
    address.line2,
    [address.postal_code, address.city].filter(Boolean).join(" "),
    address.state,
    country,
  ].filter((line): line is string => Boolean(line));
}
