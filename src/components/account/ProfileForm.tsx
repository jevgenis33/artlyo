"use client";

import { startTransition, useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Input, Label, Textarea } from "@/components/ui/Input";
import { saveProfile } from "@/lib/actions/artist";
import type { ProfileRow } from "@/lib/supabase/types";
import { FormField, invalidField } from "./FormField";
import { ImageUpload } from "./ImageUpload";

export function ProfileForm({ profile }: { profile: ProfileRow }) {
  const t = useTranslations("account");
  const [state, action, pending] = useActionState(saveProfile, { status: "idle" });
  const [uploads, setUploads] = useState(0);
  const isInvalid = (field: string) => state.fields?.includes(field) || undefined;
  const trackUpload = (uploading: boolean) => setUploads((n) => n + (uploading ? 1 : -1));

  // Submitting by hand keeps what the artist typed; React clears forms that use `action`.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  return (
    <form onSubmit={handleSubmit} className="max-w-3xl space-y-8">
      <div className="rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60 sm:p-8">
        <Label>{t("cover")}</Label>
        <ImageUpload
          key={profile.banner_path ?? "no-banner"}
          name="banner_path"
          label={t("cover")}
          userId={profile.id}
          initialPath={profile.banner_path}
          maxEdge={2000}
          className="aspect-[5/2] rounded-2xl sm:aspect-[4/1]"
          removable
          invalid={isInvalid("banner_path")}
          onUploadingChange={trackUpload}
        />
        <p className="mt-2 text-xs text-stone-500">{t("coverHint")}</p>
        <div className="mt-6 w-32">
          <Label>{t("avatar")}</Label>
          <ImageUpload
            key={profile.avatar_path ?? "no-avatar"}
            name="avatar_path"
            label={t("avatar")}
            userId={profile.id}
            initialPath={profile.avatar_path}
            maxEdge={800}
            className="h-32 rounded-full"
            removable
            invalid={isInvalid("avatar_path")}
            onUploadingChange={trackUpload}
          />
        </div>
      </div>

      <div className="grid gap-5 rounded-3xl bg-white p-6 shadow-sm ring-1 ring-stone-200/60 sm:grid-cols-2 sm:p-8">
        <FormField htmlFor="name" label={t("name")} className="sm:col-span-2">
          <Input
            id="name"
            name="name"
            required
            maxLength={80}
            defaultValue={profile.name}
            aria-invalid={isInvalid("name")}
            className={invalidField}
          />
        </FormField>
        <FormField htmlFor="location" label={t("location")}>
          <Input
            id="location"
            name="location"
            maxLength={80}
            defaultValue={profile.location}
            aria-invalid={isInvalid("location")}
            className={invalidField}
          />
        </FormField>
        <FormField htmlFor="country" label={t("country")}>
          <Input
            id="country"
            name="country"
            maxLength={80}
            defaultValue={profile.country}
            aria-invalid={isInvalid("country")}
            className={invalidField}
          />
        </FormField>
        <FormField htmlFor="bio" label={t("bio")} hint={t("bioHint")} className="sm:col-span-2">
          <Textarea
            id="bio"
            name="bio"
            rows={7}
            maxLength={2000}
            defaultValue={profile.bio}
            aria-invalid={isInvalid("bio")}
            className={invalidField}
          />
        </FormField>
        <FormField htmlFor="website" label={t("website")}>
          <Input
            id="website"
            name="website"
            placeholder="example.com"
            defaultValue={profile.website}
            aria-invalid={isInvalid("website")}
            className={invalidField}
          />
        </FormField>
        <FormField htmlFor="instagram" label="Instagram">
          <Input
            id="instagram"
            name="instagram"
            placeholder="@name"
            defaultValue={profile.instagram}
            aria-invalid={isInvalid("instagram")}
            className={invalidField}
          />
        </FormField>
      </div>

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" disabled={pending || uploads > 0}>
          {pending ? t("saving") : t("save")}
        </Button>
        <p role="status" className="text-sm">
          {!pending && state.status === "saved" && (
            <span className="text-green-700">{t("saved")}</span>
          )}
          {!pending && state.status === "invalid" && (
            <span className="text-red-600">{t("errorInvalid")}</span>
          )}
          {!pending && state.status === "failed" && (
            <span className="text-red-600">{t("errorSave")}</span>
          )}
        </p>
      </div>
    </form>
  );
}
