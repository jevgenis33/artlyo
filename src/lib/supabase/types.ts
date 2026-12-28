import type { ArtCategory, Artwork } from "@/lib/types";

export type ArtistStatus = "pending" | "approved" | "rejected";

export interface ProfileRow {
  id: string;
  slug: string;
  name: string;
  location: string;
  country: string;
  bio: string;
  website: string;
  instagram: string;
  avatar_path: string | null;
  banner_path: string | null;
  status: ArtistStatus;
  created_at: string;
}

export interface ArtworkRow {
  id: string;
  artist_id: string;
  slug: string;
  title: string;
  description: string;
  price: number;
  category: ArtCategory;
  medium: string;
  dimensions: string;
  year: number;
  image_path: string;
  status: Artwork["status"];
  published: boolean;
  created_at: string;
}

export interface InquiryRow {
  id: string;
  artwork_title: string;
  buyer_name: string;
  buyer_email: string;
  message: string;
  created_at: string;
}

export type ReviewArtistRow = Omit<ProfileRow, "avatar_path" | "banner_path"> & {
  email: string;
};
