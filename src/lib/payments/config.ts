// The business rules for sales live here. The site texts and Terms of sale repeat them,
// so update src/messages and src/content too when a number changes.

/** Artlyo's share of the artwork price. Shipping goes to the artist in full. */
export const COMMISSION_PERCENT = 10;

/** The artist is paid this many days after delivery is confirmed, unless the buyer reports a problem. */
export const AUTO_RELEASE_DAYS = 14;

/** The artist should ship within this many days. Later orders are highlighted for the admin. */
export const SHIP_WITHIN_DAYS = 7;

/** The EU. Buyers elsewhere can send an inquiry. */
export const BUYER_COUNTRIES = [
  "AT", "BE", "BG", "HR", "CY", "CZ", "DK", "EE", "FI", "FR", "DE", "GR", "HU", "IE", "IT",
  "LV", "LT", "LU", "MT", "NL", "PL", "PT", "RO", "SK", "SI", "ES", "SE",
] as const;

/** Where Stripe can pay artists of a Latvian marketplace. */
export const SELLER_COUNTRIES = [
  ...BUYER_COUNTRIES, "NO", "LI", "CH", "GB", "US", "CA", "AU", "SG",
] as const;

/** Methods that confirm at once. Slow ones could fail days after the artwork was sold. */
export const PAYMENT_METHODS = [
  "card", "link", "revolut_pay", "ideal", "bancontact", "eps", "mobilepay",
] as const;
