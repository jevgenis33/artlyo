import type { SellerType } from "@/lib/payments/types";

export const artCategories = [
  "painting",
  "sculpture",
  "digital",
  "photography",
  "mixed-media",
] as const;
export type ArtCategory = (typeof artCategories)[number];

export const artworkStatuses = ["available", "reserved", "sold"] as const;

export interface Artist {
  id: string;
  slug: string;
  name: string;
  location: string;
  country: string;
  /** Set for registered artists. Demo artists have translated bios in the message files. */
  bio?: string;
  avatarUrl: string | null;
  bannerUrl: string | null;
  website?: string;
  instagram?: string;
  /** Set once a registered artist has declared how they sell. Buyers must be told. */
  seller?: { type: SellerType; details: string };
  verified: boolean;
  featured: boolean;
}

export interface Artwork {
  id: string;
  slug: string;
  artistId: string;
  /** Set for registered artists. Demo artworks look the name up by artistId. */
  artistName?: string;
  title: string;
  description: string;
  price: number;
  /** Whole euros. Missing: can't be bought online. */
  shippingPrice?: number;
  category: ArtCategory;
  medium: string;
  dimensions: string;
  year: number;
  imageUrl: string;
  featured: boolean;
  status: (typeof artworkStatuses)[number];
}

export interface AuctionDemo {
  id: string;
  slug: string;
  artworkId: string;
  currentBid: number;
  bidCount: number;
  endsAt: string;
  reserveMet: boolean;
}

export interface InquiryPayload {
  artworkId: string;
  artworkSlug: string;
  name: string;
  email: string;
  message: string;
  locale: string;
}
