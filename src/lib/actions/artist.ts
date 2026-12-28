"use server";

import { revalidatePath } from "next/cache";
import { hasLocale } from "next-intl";
import { redirect } from "@/i18n/navigation";
import { routing } from "@/i18n/routing";
import { getArtistSession } from "@/lib/auth/artist";
import { slugify, withRandomSuffix } from "@/lib/slug";
import { MEDIA_BUCKET } from "@/lib/supabase/config";
import type { ArtistStatus } from "@/lib/supabase/types";
import { artCategories, artworkStatuses } from "@/lib/types";

export type FormState = {
  status: "idle" | "saved" | "invalid" | "failed";
  /** Names of the fields that need fixing. */
  fields?: string[];
};

type Session = NonNullable<Awaited<ReturnType<typeof getArtistSession>>>;

const UUID = /^[0-9a-f]{8}(-[0-9a-f]{4}){3}-[0-9a-f]{12}$/i;

function text(formData: FormData, name: string) {
  const value = formData.get(name);
  return typeof value === "string" ? value.trim() : "";
}

function safeLocale(value: string) {
  return hasLocale(routing.locales, value) ? value : routing.defaultLocale;
}

function isOwnImage(path: string, session: Session) {
  return path.startsWith(`${session.profile.id}/`);
}

function refreshPublicPages() {
  revalidatePath("/[locale]", "page");
  revalidatePath("/[locale]/explore", "page");
  revalidatePath("/[locale]/artist/[slug]", "page");
  revalidatePath("/[locale]/artwork/[slug]", "page");
}

async function removeImages(session: Session, paths: (string | null)[]) {
  const existing = paths.filter((path): path is string => Boolean(path));
  if (existing.length === 0) return;
  const { error } = await session.supabase.storage.from(MEDIA_BUCKET).remove(existing);
  if (error) console.error("Could not remove old photos:", error.message);
}

/** Accepts "@name", "name" or a full Instagram link. */
function parseInstagram(value: string) {
  return value
    .replace(/^https?:\/\/(www\.)?instagram\.com\//i, "")
    .replace(/^@/, "")
    .replace(/[/?].*$/, "");
}

function parseWebsite(value: string) {
  if (!value) return "";
  const candidate = /^[a-z][a-z0-9+.-]*:/i.test(value) ? value : `https://${value}`;
  try {
    const url = new URL(candidate);
    const isWeb = url.protocol === "https:" || url.protocol === "http:";
    return isWeb && url.hostname.includes(".") && url.href.length <= 200 ? url.href : null;
  } catch {
    return null;
  }
}

export async function saveProfile(_previous: FormState, formData: FormData): Promise<FormState> {
  const session = await getArtistSession();
  if (!session) return { status: "failed" };

  const website = parseWebsite(text(formData, "website"));
  const values = {
    name: text(formData, "name"),
    location: text(formData, "location"),
    country: text(formData, "country"),
    bio: text(formData, "bio"),
    instagram: parseInstagram(text(formData, "instagram")),
    avatar_path: text(formData, "avatar_path") || null,
    banner_path: text(formData, "banner_path") || null,
  };

  const fields: string[] = [];
  if (!values.name || values.name.length > 80) fields.push("name");
  if (values.location.length > 80) fields.push("location");
  if (values.country.length > 80) fields.push("country");
  if (values.bio.length > 2000) fields.push("bio");
  if (website === null) fields.push("website");
  if (values.instagram && !/^[A-Za-z0-9._]{1,30}$/.test(values.instagram)) fields.push("instagram");
  if (values.avatar_path && !isOwnImage(values.avatar_path, session)) fields.push("avatar_path");
  if (values.banner_path && !isOwnImage(values.banner_path, session)) fields.push("banner_path");
  if (fields.length > 0) return { status: "invalid", fields };

  const { profile, supabase } = session;
  const { error } = await supabase
    .from("profiles")
    .update({ ...values, website: website ?? "" })
    .eq("id", profile.id);
  if (error) {
    console.error("Could not save profile:", error.message);
    return { status: "failed" };
  }

  await removeImages(session, [
    profile.avatar_path !== values.avatar_path ? profile.avatar_path : null,
    profile.banner_path !== values.banner_path ? profile.banner_path : null,
  ]);
  refreshPublicPages();
  revalidatePath("/[locale]/account", "layout");
  return { status: "saved" };
}

export async function saveArtwork(_previous: FormState, formData: FormData): Promise<FormState> {
  const session = await getArtistSession();
  if (!session) return { status: "failed" };

  const id = text(formData, "id");
  const values = {
    title: text(formData, "title"),
    description: text(formData, "description"),
    price: Number(text(formData, "price")),
    // Empty is not the same as 0: without a shipping price the artwork can't be bought online.
    shipping_price: text(formData, "shipping_price") === "" ? null : Number(text(formData, "shipping_price")),
    category: text(formData, "category"),
    medium: text(formData, "medium"),
    dimensions: text(formData, "dimensions"),
    year: Number(text(formData, "year")),
    image_path: text(formData, "image_path"),
    status: text(formData, "status"),
    published: formData.get("published") === "on",
  };

  const fields: string[] = [];
  if (!isOwnImage(values.image_path, session)) fields.push("image_path");
  if (!values.title || values.title.length > 120) fields.push("title");
  if (!artCategories.some((category) => category === values.category)) fields.push("category");
  if (!values.medium || values.medium.length > 120) fields.push("medium");
  if (values.dimensions.length > 80) fields.push("dimensions");
  if (!Number.isInteger(values.year) || values.year < 1000 || values.year > new Date().getFullYear() + 1) {
    fields.push("year");
  }
  if (!Number.isInteger(values.price) || values.price < 1 || values.price > 10_000_000) {
    fields.push("price");
  }
  const shipping = values.shipping_price;
  if (shipping !== null && (!Number.isInteger(shipping) || shipping < 0 || shipping > 10_000)) {
    fields.push("shipping_price");
  }
  if (values.description.length > 3000) fields.push("description");
  if (!artworkStatuses.some((status) => status === values.status)) fields.push("status");
  if (id && !UUID.test(id)) return { status: "failed" };
  if (fields.length > 0) return { status: "invalid", fields };

  const { supabase, profile } = session;

  if (id) {
    const { data: previous } = await supabase
      .from("artworks")
      .select("image_path")
      .eq("id", id)
      .eq("artist_id", profile.id)
      .maybeSingle();
    if (!previous) return { status: "failed" };

    const { error } = await supabase
      .from("artworks")
      .update(values)
      .eq("id", id)
      .eq("artist_id", profile.id);
    if (error) {
      console.error("Could not save artwork:", error.message);
      return { status: "failed" };
    }
    if (previous.image_path !== values.image_path) {
      await removeImages(session, [previous.image_path]);
    }
  } else {
    const slug = withRandomSuffix(slugify(values.title, "artwork"));
    const { error } = await supabase.from("artworks").insert({ ...values, slug });
    if (error) {
      console.error("Could not add artwork:", error.message);
      return { status: "failed" };
    }
  }

  refreshPublicPages();
  revalidatePath("/[locale]/account", "layout");
  return redirect({ href: "/account", locale: safeLocale(text(formData, "locale")) });
}

export async function deleteArtwork(id: string, locale: string): Promise<FormState> {
  const session = await getArtistSession();
  if (!session || !UUID.test(id)) return { status: "failed" };

  const { data, error } = await session.supabase
    .from("artworks")
    .delete()
    .eq("id", id)
    .eq("artist_id", session.profile.id)
    .select("image_path");
  if (error || data.length === 0) {
    console.error("Could not delete artwork:", error?.message ?? "not found");
    return { status: "failed" };
  }

  await removeImages(session, data.map((row) => row.image_path as string));
  refreshPublicPages();
  revalidatePath("/[locale]/account", "layout");
  return redirect({ href: "/account", locale: safeLocale(locale) });
}

export async function setArtistStatus(artistId: string, status: ArtistStatus): Promise<FormState> {
  const session = await getArtistSession();
  if (!session?.isAdmin || !UUID.test(artistId)) return { status: "failed" };
  if (status !== "approved" && status !== "rejected") return { status: "failed" };

  // The database function checks the admin list again.
  const { error } = await session.supabase.rpc("set_artist_status", {
    target_id: artistId,
    new_status: status,
  });
  if (error) {
    console.error("Could not change artist status:", error.message);
    return { status: "failed" };
  }

  refreshPublicPages();
  revalidatePath("/[locale]/account", "layout");
  return { status: "saved" };
}
