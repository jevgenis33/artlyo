"use client";

import { startTransition, useActionState, useState } from "react";
import { useLocale, useTranslations } from "next-intl";
import { Trash2 } from "lucide-react";
import { Link } from "@/i18n/navigation";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { deleteArtwork, saveArtwork, type FormState } from "@/lib/actions/artist";
import type { ArtworkRow } from "@/lib/supabase/types";
import { artCategories, artworkStatuses } from "@/lib/types";
import { cn } from "@/lib/utils";
import { FormField, invalidField } from "./FormField";
import { ImageUpload } from "./ImageUpload";

const selectStyle =
  "h-11 w-full rounded-xl border border-stone-200 bg-white px-3 text-sm text-stone-900 focus:border-amber-700 focus:outline-none focus:ring-2 focus:ring-amber-700/20";

export function ArtworkForm({ userId, artwork }: { userId: string; artwork?: ArtworkRow }) {
  const t = useTranslations("account");
  const tCategory = useTranslations("categories");
  const tArtwork = useTranslations("artwork");
  const locale = useLocale();
  const [state, save, saving] = useActionState(saveArtwork, { status: "idle" });
  const [deleteState, remove, deleting] = useActionState<FormState>(
    () => deleteArtwork(artwork?.id ?? "", locale),
    { status: "idle" },
  );
  const [uploading, setUploading] = useState(false);
  const busy = saving || deleting || uploading;
  const isInvalid = (field: string) => state.fields?.includes(field) || undefined;

  // Submitting by hand keeps what the artist typed; React clears forms that use `action`.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => save(formData));
  }

  return (
    <form onSubmit={handleSubmit} className="grid items-start gap-8 lg:grid-cols-2">
      <input type="hidden" name="locale" value={locale} />
      <input type="hidden" name="id" value={artwork?.id ?? ""} />

      <div>
        <Label>{t("photo")}</Label>
        <ImageUpload
          name="image_path"
          label={t("photo")}
          userId={userId}
          initialPath={artwork?.image_path ?? null}
          maxEdge={2400}
          fit="contain"
          className="aspect-[4/5] rounded-3xl"
          invalid={isInvalid("image_path")}
          onUploadingChange={setUploading}
        />
        <p className="mt-2 text-xs text-stone-500">{t("photoHint")}</p>
      </div>

      <div className="space-y-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60 sm:p-8">
        <FormField htmlFor="title" label={t("title")}>
          <Input
            id="title"
            name="title"
            required
            maxLength={120}
            defaultValue={artwork?.title}
            aria-invalid={isInvalid("title")}
            className={invalidField}
          />
        </FormField>

        <div className="grid gap-5 sm:grid-cols-2">
          <FormField htmlFor="category" label={tArtwork("category")}>
            <select
              id="category"
              name="category"
              defaultValue={artwork?.category ?? "painting"}
              className={selectStyle}
            >
              {artCategories.map((category) => (
                <option key={category} value={category}>
                  {tCategory(category)}
                </option>
              ))}
            </select>
          </FormField>
          <FormField htmlFor="medium" label={tArtwork("medium")}>
            <Input
              id="medium"
              name="medium"
              required
              maxLength={120}
              placeholder={t("mediumPlaceholder")}
              defaultValue={artwork?.medium}
              aria-invalid={isInvalid("medium")}
              className={invalidField}
            />
          </FormField>
          <FormField htmlFor="dimensions" label={tArtwork("dimensions")}>
            <Input
              id="dimensions"
              name="dimensions"
              maxLength={80}
              placeholder="80 × 100 cm"
              defaultValue={artwork?.dimensions}
              aria-invalid={isInvalid("dimensions")}
              className={invalidField}
            />
          </FormField>
          <FormField htmlFor="year" label={tArtwork("year")}>
            <Input
              id="year"
              name="year"
              type="number"
              required
              min={1000}
              max={new Date().getFullYear() + 1}
              defaultValue={artwork?.year ?? new Date().getFullYear()}
              aria-invalid={isInvalid("year")}
              className={invalidField}
            />
          </FormField>
          <FormField htmlFor="price" label={t("price")}>
            <Input
              id="price"
              name="price"
              type="number"
              required
              min={1}
              max={10000000}
              step={1}
              defaultValue={artwork?.price}
              aria-invalid={isInvalid("price")}
              className={invalidField}
            />
          </FormField>
          <FormField htmlFor="shipping_price" label={t("shippingPrice")} hint={t("shippingPriceHint")}>
            <Input
              id="shipping_price"
              name="shipping_price"
              type="number"
              min={0}
              max={10000}
              step={1}
              defaultValue={artwork?.shipping_price ?? undefined}
              aria-invalid={isInvalid("shipping_price")}
              className={invalidField}
            />
          </FormField>
          <FormField htmlFor="status" label={tArtwork("status")}>
            <select
              id="status"
              name="status"
              defaultValue={artwork?.status ?? "available"}
              className={selectStyle}
            >
              {artworkStatuses.map((status) => (
                <option key={status} value={status}>
                  {tArtwork(status)}
                </option>
              ))}
            </select>
          </FormField>
        </div>

        <FormField htmlFor="description" label={t("description")}>
          <Textarea
            id="description"
            name="description"
            rows={5}
            maxLength={3000}
            defaultValue={artwork?.description}
            aria-invalid={isInvalid("description")}
            className={invalidField}
          />
        </FormField>

        <label className="flex items-start gap-3 text-sm text-stone-700">
          <input
            type="checkbox"
            name="published"
            defaultChecked={artwork?.published ?? true}
            className="mt-0.5 h-4 w-4 accent-amber-800"
          />
          <span>
            <span className="font-medium">{t("visible")}</span>
            <span className="block text-xs text-stone-500">{t("visibleHint")}</span>
          </span>
        </label>

        {(state.status === "invalid" || state.status === "failed" || deleteState.status === "failed") &&
          !busy && (
            <p role="alert" className="text-sm text-red-600">
              {state.status !== "invalid"
                ? t("errorSave")
                : isInvalid("image_path")
                  ? t("errorPhotoMissing")
                  : t("errorInvalid")}
            </p>
          )}

        <div className="flex flex-wrap items-center gap-3 border-t border-stone-100 pt-5">
          <Button type="submit" disabled={busy}>
            {saving ? t("saving") : t("save")}
          </Button>
          <Link
            href="/account"
            className="px-3 text-sm font-medium text-stone-600 hover:text-stone-900"
          >
            {t("cancel")}
          </Link>
          {artwork && (
            <Button
              type="button"
              variant="ghost"
              disabled={busy}
              className={cn("ml-auto text-red-700 hover:bg-red-50")}
              onClick={() => {
                if (window.confirm(t("deleteConfirm"))) startTransition(() => remove());
              }}
            >
              <Trash2 className="h-4 w-4" />
              {t("delete")}
            </Button>
          )}
        </div>
      </div>
    </form>
  );
}
