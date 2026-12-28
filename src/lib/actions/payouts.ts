"use server";

import { revalidatePath } from "next/cache";
import { hasLocale } from "next-intl";
import { routing } from "@/i18n/routing";
import { getArtistSession } from "@/lib/auth/artist";
import { SELLER_COUNTRIES } from "@/lib/payments/config";
import {
  createDashboardUrl,
  createOnboardingUrl,
  createSellerAccount,
  getSellerAccount,
} from "@/lib/payments/sellers";
import { paymentsEnabled } from "@/lib/payments/stripe";
import type { FormState } from "./artist";

export type LinkResult = { url: string } | { error: true };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function saveSellerDetails(
  _previous: FormState,
  formData: FormData,
): Promise<FormState> {
  const session = await getArtistSession();
  if (!session) return { status: "failed" };

  const text = (name: string) => String(formData.get(name) ?? "").trim();
  const isBusiness = text("seller_type") === "business";
  const values = {
    seller_type: text("seller_type"),
    business_name: isBusiness ? text("business_name") : "",
    business_reg_no: isBusiness ? text("business_reg_no") : "",
    business_address: isBusiness ? text("business_address") : "",
    business_email: isBusiness ? text("business_email") : "",
  };

  const fields: string[] = [];
  if (!isBusiness && values.seller_type !== "private") fields.push("seller_type");
  if (isBusiness) {
    if (!values.business_name || values.business_name.length > 120) fields.push("business_name");
    if (values.business_reg_no.length > 40) fields.push("business_reg_no");
    if (!values.business_address || values.business_address.length > 200) {
      fields.push("business_address");
    }
    if (!EMAIL.test(values.business_email) || values.business_email.length > 120) {
      fields.push("business_email");
    }
  }
  if (fields.length > 0) return { status: "invalid", fields };

  const { error } = await session.supabase
    .from("profiles")
    .update(values)
    .eq("id", session.profile.id);
  if (error) {
    console.error("Could not save seller details:", error.message);
    return { status: "failed" };
  }
  revalidatePath("/[locale]/artwork/[slug]", "page");
  revalidatePath("/[locale]/account", "layout");
  return { status: "saved" };
}

/** Address of the Stripe page where the artist enters or manages bank details. */
export async function openStripe(
  target: "onboarding" | "dashboard",
  locale: string,
  country: string,
): Promise<LinkResult> {
  const session = await getArtistSession();
  if (!paymentsEnabled || !session?.profile.seller_type) return { error: true };
  const { profile } = session;
  const safeLocale = hasLocale(routing.locales, locale) ? locale : routing.defaultLocale;

  try {
    let account = await getSellerAccount(profile.id);
    if (target === "dashboard") {
      return account ? { url: await createDashboardUrl(account, safeLocale) } : { error: true };
    }
    if (!account) {
      if (profile.status !== "approved") return { error: true };
      if (!SELLER_COUNTRIES.some((code) => code === country)) return { error: true };
      account = await createSellerAccount({
        artistId: profile.id,
        name: profile.business_name || profile.name,
        email: session.email,
        country,
        isBusiness: profile.seller_type === "business",
        website: profile.website,
        locale: safeLocale,
      });
    }
    return { url: await createOnboardingUrl(account, safeLocale) };
  } catch (error) {
    console.error("Could not open Stripe:", error);
    return { error: true };
  }
}
