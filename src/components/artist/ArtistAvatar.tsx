import Image from "next/image";
import { cn } from "@/lib/utils";

/** The artist's photo, or their initials when they haven't uploaded one. */
export function ArtistAvatar({
  name,
  url,
  sizes,
  className,
}: {
  name: string;
  url: string | null;
  sizes: string;
  className?: string;
}) {
  const initials = name
    .split(/\s+/)
    .slice(0, 2)
    .map((word) => [...word][0] ?? "")
    .join("")
    .toUpperCase();

  return (
    <div
      className={cn(
        "relative flex shrink-0 items-center justify-center overflow-hidden rounded-full bg-amber-100 font-serif text-amber-900",
        className,
      )}
    >
      {url ? (
        <Image src={url} alt={name} fill className="object-cover" sizes={sizes} />
      ) : (
        <span aria-hidden>{initials}</span>
      )}
    </div>
  );
}
