import "server-only";
import { cache } from "react";
import type { User } from "@supabase/supabase-js";
import { redirect } from "@/i18n/navigation";
import { getArtistBySlug } from "@/lib/data/artists";
import { slugify, withRandomSuffix } from "@/lib/slug";
import { createSessionClient } from "@/lib/supabase/session";
import type { ProfileRow } from "@/lib/supabase/types";

type SessionClient = Awaited<ReturnType<typeof createSessionClient>>;

export const getUser = cache(async (): Promise<User | null> => {
  const supabase = await createSessionClient();
  const { data } = await supabase.auth.getUser();
  return data.user;
});

async function loadProfile(supabase: SessionClient, userId: string) {
  const { data, error } = await supabase
    .from("profiles")
    .select("*")
    .eq("id", userId)
    .maybeSingle();
  if (error) throw new Error(`Could not load profile: ${error.message}`);
  return data as ProfileRow | null;
}

/** First sign-in: creates the artist's profile, waiting for approval. */
async function createProfile(supabase: SessionClient, user: User) {
  const metadata = user.user_metadata as { full_name?: string; name?: string };
  const name = (metadata.full_name || metadata.name || "Artist").trim().slice(0, 80) || "Artist";
  const base = slugify(name, "artist");
  const slugs = getArtistBySlug(base)
    ? [withRandomSuffix(base)]
    : [base, withRandomSuffix(base)];

  for (const slug of slugs) {
    const { error } = await supabase.from("profiles").insert({ id: user.id, slug, name });
    // 23505: the slug is taken, or a parallel request already created this profile.
    if (error && error.code !== "23505") {
      throw new Error(`Could not create profile: ${error.message}`);
    }
    const profile = await loadProfile(supabase, user.id);
    if (profile) return profile;
  }
  throw new Error("Could not create profile: no free address");
}

/** The signed-in artist, or null. Call this in every private page and Server Action. */
export const getArtistSession = cache(async () => {
  const user = await getUser();
  if (!user) return null;

  const supabase = await createSessionClient();
  const [profile, admin] = await Promise.all([
    loadProfile(supabase, user.id),
    supabase.from("admins").select("user_id").eq("user_id", user.id).maybeSingle(),
  ]);

  return {
    supabase,
    email: user.email ?? "",
    profile: profile ?? (await createProfile(supabase, user)),
    isAdmin: Boolean(admin.data),
  };
});

export async function requireArtist(locale: string) {
  const session = await getArtistSession();
  if (!session) return redirect({ href: "/sign-in", locale });
  return session;
}
