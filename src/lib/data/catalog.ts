import "server-only";
import { cache } from "react";
import { createClient } from "@supabase/supabase-js";
import { SUPABASE_ANON_KEY, SUPABASE_URL, mediaUrl } from "@/lib/supabase/config";
import type { ArtworkRow, ProfileRow } from "@/lib/supabase/types";
import type { Artist, Artwork } from "@/lib/types";
import { getArtistById, getArtistBySlug, getFeaturedArtists } from "./artists";
import {
  artworks as demoArtworks,
  getArtworkBySlug,
  getArtworksByArtist,
  getFeaturedArtworks,
} from "./artworks";

// Public pages show approved artists from the database next to the demo catalogue.

type ArtworkWithArtist = ArtworkRow & { profiles: { name: string } | null };

const ARTWORK_COLUMNS = "*, profiles!inner(name)";
const TIMEOUT_MS = 8000;

function publicClient() {
  if (!SUPABASE_URL || !SUPABASE_ANON_KEY) return null;
  return createClient(SUPABASE_URL, SUPABASE_ANON_KEY, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
}

export function toArtist(row: ProfileRow): Artist {
  return {
    id: row.id,
    slug: row.slug,
    name: row.name,
    location: row.location,
    country: row.country,
    bio: row.bio,
    avatarUrl: row.avatar_path && mediaUrl(row.avatar_path),
    bannerUrl: row.banner_path && mediaUrl(row.banner_path),
    website: row.website || undefined,
    instagram: row.instagram || undefined,
    seller: row.seller_type
      ? {
          type: row.seller_type,
          details: [row.business_name, row.business_reg_no, row.business_address, row.business_email]
            .filter(Boolean)
            .join(", "),
        }
      : undefined,
    verified: row.status === "approved",
    featured: false,
  };
}

export function toArtwork(row: ArtworkRow, artistName: string): Artwork {
  return {
    id: row.id,
    slug: row.slug,
    artistId: row.artist_id,
    artistName,
    title: row.title,
    description: row.description,
    price: row.price,
    shippingPrice: row.shipping_price ?? undefined,
    category: row.category,
    medium: row.medium,
    dimensions: row.dimensions,
    year: row.year,
    imageUrl: mediaUrl(row.image_path),
    featured: false,
    status: row.status,
  };
}

/** Newest first. Lists fall back to the demo catalogue when the database is unreachable. */
const listRealArtworks = cache(async (): Promise<Artwork[]> => {
  const supabase = publicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("artworks")
    .select(ARTWORK_COLUMNS)
    .eq("published", true)
    .eq("profiles.status", "approved")
    .order("created_at", { ascending: false })
    .limit(500)
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS));

  if (error) {
    console.error("Could not load artworks:", error.message);
    return [];
  }
  return (data as ArtworkWithArtist[]).map((row) => toArtwork(row, row.profiles?.name ?? ""));
});

const listRealArtists = cache(async (): Promise<Artist[]> => {
  const supabase = publicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("status", "approved")
    .order("created_at", { ascending: false })
    .limit(6)
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS));

  if (error) {
    console.error("Could not load artists:", error.message);
    return [];
  }
  return (data as ProfileRow[]).map(toArtist);
});

export async function listArtworks() {
  return [...(await listRealArtworks()), ...demoArtworks];
}

export async function listFeaturedArtworks(limit: number) {
  const available = (await listRealArtworks()).filter((a) => a.status === "available");
  return [...available, ...getFeaturedArtworks()].slice(0, limit);
}

export async function listFeaturedArtists(limit: number) {
  return [...(await listRealArtists()), ...getFeaturedArtists()].slice(0, limit);
}

/**
 * Single pages throw when the database fails, instead of answering "not found":
 * Next.js then keeps serving the last good version of the page.
 */
export const findArtistPage = cache(async (slug: string) => {
  const demo = getArtistBySlug(slug);
  if (demo) return { artist: demo, works: getArtworksByArtist(demo.id) };

  const supabase = publicClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("slug", slug)
    .eq("status", "approved")
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS))
    .maybeSingle();
  if (error) throw new Error(`Could not load artist: ${error.message}`);
  if (!data) return null;

  const artist = toArtist(data as ProfileRow);
  return { artist, works: await loadArtworksOf(artist) };
});

export const findArtworkPage = cache(async (slug: string) => {
  const demo = getArtworkBySlug(slug);
  if (demo) {
    const artist = getArtistById(demo.artistId);
    if (!artist) return null;
    return { artwork: demo, artist, works: getArtworksByArtist(artist.id) };
  }

  const supabase = publicClient();
  if (!supabase) return null;

  const { data, error } = await supabase
    .from("artworks")
    .select("*, profiles!inner(*)")
    .eq("slug", slug)
    .eq("published", true)
    .eq("profiles.status", "approved")
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS))
    .maybeSingle();
  if (error) throw new Error(`Could not load artwork: ${error.message}`);
  if (!data) return null;

  const row = data as ArtworkRow & { profiles: ProfileRow };
  const artist = toArtist(row.profiles);
  return { artwork: toArtwork(row, artist.name), artist, works: await loadArtworksOf(artist) };
});

async function loadArtworksOf(artist: Artist) {
  const supabase = publicClient();
  if (!supabase) return [];

  const { data, error } = await supabase
    .from("artworks")
    .select("*")
    .eq("artist_id", artist.id)
    .eq("published", true)
    .order("created_at", { ascending: false })
    .abortSignal(AbortSignal.timeout(TIMEOUT_MS));
  if (error) throw new Error(`Could not load artworks: ${error.message}`);
  return (data as ArtworkRow[]).map((row) => toArtwork(row, artist.name));
}
