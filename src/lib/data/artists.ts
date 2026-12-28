import type { Artist } from "@/lib/types";

/** Demo artists. They are not real people, so none of them is marked as verified. */
export const artists: Artist[] = [
  {
    id: "1",
    slug: "mara-kalnina",
    name: "Māra Kalniņa",
    location: "Riga",
    country: "Latvia",
    avatarUrl:
      "https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&h=400&fit=crop&crop=faces",
    bannerUrl:
      "https://images.unsplash.com/photo-1578301978693-85fa9c0320b9?w=1200&h=400&fit=crop",
    instagram: "@marakalnina",
    verified: false,
    featured: true,
  },
  {
    id: "2",
    slug: "peteris-krumins",
    name: "Pēteris Krūmiņš",
    location: "Cēsis",
    country: "Latvia",
    avatarUrl:
      "https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400&h=400&fit=crop&crop=faces",
    bannerUrl:
      "https://images.unsplash.com/photo-1565193566173-7a0ee3dbe261?w=1200&h=400&fit=crop",
    verified: false,
    featured: true,
  },
  {
    id: "3",
    slug: "inese-berzina",
    name: "Inese Bērziņa",
    location: "Riga",
    country: "Latvia",
    avatarUrl:
      "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&h=400&fit=crop&crop=faces",
    bannerUrl:
      "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=1200&h=400&fit=crop",
    instagram: "@ineseberzina",
    verified: false,
    featured: true,
  },
  {
    id: "4",
    slug: "lars-eriksen",
    name: "Lars Eriksen",
    location: "Oslo",
    country: "Norway",
    avatarUrl:
      "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&h=400&fit=crop&crop=faces",
    bannerUrl:
      "https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=1200&h=400&fit=crop",
    verified: false,
    featured: false,
  },
  {
    id: "5",
    slug: "anna-muller",
    name: "Anna Müller",
    location: "Berlin",
    country: "Germany",
    avatarUrl:
      "https://images.unsplash.com/photo-1594744803329-e58b31de8bf5?w=400&h=400&fit=crop&crop=faces",
    bannerUrl:
      "https://images.unsplash.com/photo-1541961017774-22349e4a1262?w=1200&h=400&fit=crop",
    instagram: "@annamueller.art",
    verified: false,
    featured: false,
  },
  {
    id: "6",
    slug: "sofia-volkova",
    name: "Sofia Volkova",
    location: "Riga",
    country: "Latvia",
    avatarUrl:
      "https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400&h=400&fit=crop&crop=faces",
    bannerUrl:
      "https://images.unsplash.com/photo-1549490349-8643362247b5?w=1200&h=400&fit=crop",
    verified: false,
    featured: false,
  },
];

export function getArtistBySlug(slug: string) {
  return artists.find((a) => a.slug === slug);
}

export function getArtistById(id: string) {
  return artists.find((a) => a.id === id);
}

export function getFeaturedArtists() {
  return artists.filter((a) => a.featured);
}
