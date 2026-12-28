"use client";

import { useRef, useState } from "react";
import { useTranslations } from "next-intl";
import { ImagePlus, Loader2 } from "lucide-react";
import { getBrowserSupabase } from "@/lib/supabase/browser";
import { MEDIA_BUCKET, mediaUrl } from "@/lib/supabase/config";
import { resizeImage } from "@/lib/resize-image";
import { cn } from "@/lib/utils";

interface ImageUploadProps {
  /** Name of the hidden form field that carries the uploaded photo's path. */
  name: string;
  label: string;
  userId: string;
  initialPath: string | null;
  maxEdge: number;
  className?: string;
  fit?: "cover" | "contain";
  /** For optional photos: shows a button that clears the current one. */
  removable?: boolean;
  invalid?: boolean;
  onUploadingChange: (uploading: boolean) => void;
}

export function ImageUpload({
  name,
  label,
  userId,
  initialPath,
  maxEdge,
  className,
  fit = "cover",
  removable,
  invalid,
  onUploadingChange,
}: ImageUploadProps) {
  const t = useTranslations("account");
  const inputRef = useRef<HTMLInputElement>(null);
  const [path, setPath] = useState(initialPath);
  const [uploading, setUploading] = useState(false);
  const [error, setError] = useState<"type" | "upload" | null>(null);

  async function upload(file: File) {
    setError(null);
    setUploading(true);
    onUploadingChange(true);
    try {
      let photo: Blob;
      try {
        photo = await resizeImage(file, maxEdge);
      } catch {
        setError("type");
        return;
      }

      const storage = getBrowserSupabase().storage.from(MEDIA_BUCKET);
      const newPath = `${userId}/${crypto.randomUUID()}.jpg`;
      const { error: uploadError } = await storage.upload(newPath, photo, {
        contentType: "image/jpeg",
        cacheControl: "31536000",
      });
      if (uploadError) {
        console.error("Upload failed:", uploadError.message);
        setError("upload");
        return;
      }

      // The saved photo is removed by the server on save; drop only unsaved ones here.
      if (path && path !== initialPath) void storage.remove([path]);
      setPath(newPath);
    } finally {
      setUploading(false);
      onUploadingChange(false);
    }
  }

  function clear() {
    if (path && path !== initialPath) {
      void getBrowserSupabase().storage.from(MEDIA_BUCKET).remove([path]);
    }
    setError(null);
    setPath(null);
  }

  return (
    <div>
      <input type="hidden" name={name} value={path ?? ""} />
      <input
        ref={inputRef}
        type="file"
        accept="image/jpeg,image/png,image/webp"
        className="hidden"
        onChange={(event) => {
          const file = event.target.files?.[0];
          event.target.value = "";
          if (file) void upload(file);
        }}
      />
      <button
        type="button"
        aria-label={label}
        disabled={uploading}
        onClick={() => inputRef.current?.click()}
        onDragOver={(event) => event.preventDefault()}
        onDrop={(event) => {
          event.preventDefault();
          const file = event.dataTransfer.files[0];
          if (file && !uploading) void upload(file);
        }}
        className={cn(
          "group relative flex w-full items-center justify-center overflow-hidden border border-dashed bg-stone-100 text-stone-500 transition-colors hover:border-amber-800 focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-700",
          invalid ? "border-red-500" : "border-stone-300",
          className,
        )}
      >
        {path && (
          // eslint-disable-next-line @next/next/no-img-element -- instant preview, no optimizer needed
          <img
            src={mediaUrl(path)}
            alt=""
            className={cn(
              "absolute inset-0 h-full w-full",
              fit === "cover" ? "object-cover" : "object-contain",
            )}
          />
        )}
        <span
          className={cn(
            "relative flex flex-col items-center gap-2 p-3 text-center text-xs font-medium",
            path &&
              !uploading &&
              "rounded-xl bg-stone-900/70 text-white opacity-0 transition-opacity group-hover:opacity-100 group-focus-visible:opacity-100",
            path && uploading && "rounded-xl bg-stone-900/70 text-white",
          )}
        >
          {uploading ? (
            <Loader2 className="h-6 w-6 animate-spin" />
          ) : (
            <ImagePlus className="h-6 w-6" />
          )}
          {uploading ? t("uploading") : path ? t("replacePhoto") : t("choosePhoto")}
        </span>
      </button>
      {removable && path && !uploading && (
        <button
          type="button"
          onClick={clear}
          className="mt-2 text-xs font-medium text-stone-600 underline hover:text-red-700"
        >
          {t("removePhoto")}
        </button>
      )}
      {error && (
        <p role="alert" className="mt-2 text-sm text-red-600">
          {error === "type" ? t("errorPhotoType") : t("errorUpload")}
        </p>
      )}
    </div>
  );
}
