import { NextResponse } from "next/server";
import { findArtworkPage } from "@/lib/data/catalog";
import { getSupabase } from "@/lib/supabase/server";
import type { InquiryPayload } from "@/lib/types";

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as InquiryPayload;

    if (!body.name || !body.email || !body.message || !body.artworkId || !body.artworkSlug) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }

    // Look the artwork up here, so a message can only reach the artist who really owns it.
    const page = await findArtworkPage(body.artworkSlug);
    if (!page || page.artwork.id !== body.artworkId) {
      return NextResponse.json({ error: "Unknown artwork" }, { status: 404 });
    }
    const isRegisteredArtist = page.artist.bio !== undefined;

    const supabase = getSupabase();

    if (supabase) {
      const { error } = await supabase.from("inquiries").insert({
        artwork_id: page.artwork.id,
        artwork_title: page.artwork.title,
        artist_name: page.artist.name,
        ...(isRegisteredArtist && { artist_id: page.artist.id }),
        buyer_name: body.name,
        buyer_email: body.email,
        message: body.message,
        locale: body.locale,
      });

      if (error) {
        console.error("Supabase inquiry error:", error);
        return NextResponse.json({ error: "Database error" }, { status: 500 });
      }
    } else {
      console.log("[MVP] Inquiry received (no Supabase configured):", body);
    }

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }
}
