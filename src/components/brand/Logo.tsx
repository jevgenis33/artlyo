import { cn } from "@/lib/utils";

type LogoProps = {
  className?: string;
  size?: "sm" | "md" | "lg" | "hero";
  /** dark = logo-1 on light UI; light = logo-4 on dark UI */
  variant?: "dark" | "light";
  /** logo-1 (with tagline) or logo-2 (wordmark) — dark variant only */
  mark?: "full" | "mark";
};

const markHeight = {
  sm: "h-10",
  md: "h-14",
  lg: "h-20 sm:h-24",
  hero: "h-28 sm:h-36 md:h-44",
} as const;

export function Logo({
  className,
  size = "md",
  variant = "dark",
  mark = "full",
}: LogoProps) {
  if (variant === "light") {
    return (
      <span className={cn("inline-flex items-center bg-transparent", className)}>
        <img
          src="/brand/logo-on-dark.png"
          alt="Artlyo — Art loves you"
          width={1509}
          height={663}
          className={cn(
            "bg-transparent object-contain",
            markHeight[size],
            "w-auto",
          )}
        />
      </span>
    );
  }

  const src =
    mark === "mark" ? "/brand/logo-mark.png" : "/brand/logo-full.png";
  const dims =
    mark === "mark"
      ? { width: 1872, height: 702 }
      : { width: 1761, height: 713 };

  return (
    <span className={cn("inline-flex items-center bg-transparent", className)}>
      <img
        src={src}
        alt="Artlyo — Art loves you"
        width={dims.width}
        height={dims.height}
        className={cn(
          "bg-transparent object-contain object-left",
          markHeight[size],
          "w-auto",
        )}
      />
    </span>
  );
}
