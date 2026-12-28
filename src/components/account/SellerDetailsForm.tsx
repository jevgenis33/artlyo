"use client";

import { startTransition, useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { Button } from "@/components/ui/Button";
import { Input } from "@/components/ui/Input";
import { saveSellerDetails } from "@/lib/actions/payouts";
import type { ProfileRow } from "@/lib/supabase/types";
import { FormField, invalidField } from "./FormField";

const businessFields = [
  { name: "business_name", label: "businessName", maxLength: 120, required: true, type: "text" },
  { name: "business_reg_no", label: "businessRegNo", maxLength: 40, required: false, type: "text" },
  { name: "business_address", label: "businessAddress", maxLength: 200, required: true, type: "text" },
  { name: "business_email", label: "businessEmail", maxLength: 120, required: true, type: "email" },
] as const;

export function SellerDetailsForm({ profile }: { profile: ProfileRow }) {
  const t = useTranslations("payouts");
  const tAccount = useTranslations("account");
  const [type, setType] = useState(profile.seller_type);
  const [state, action, pending] = useActionState(saveSellerDetails, { status: "idle" });

  // Submitting by hand keeps what the artist typed; React clears forms that use `action`.
  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formData = new FormData(event.currentTarget);
    startTransition(() => action(formData));
  }

  return (
    <form onSubmit={handleSubmit} className="mt-5 space-y-5">
      <fieldset className="space-y-3">
        <legend className="sr-only">{t("step1")}</legend>
        {(["private", "business"] as const).map((option) => (
          <label key={option} className="flex items-start gap-3 text-sm text-stone-700">
            <input
              type="radio"
              name="seller_type"
              value={option}
              required
              checked={type === option}
              onChange={() => setType(option)}
              className="mt-0.5 h-4 w-4 accent-amber-800"
            />
            <span>
              <span className="font-medium">{t(option)}</span>
              <span className="block text-xs text-stone-500">{t(`${option}Desc`)}</span>
            </span>
          </label>
        ))}
      </fieldset>

      {type === "business" && (
        <div className="grid gap-5 sm:grid-cols-2">
          {businessFields.map((field) => (
            <FormField key={field.name} htmlFor={field.name} label={t(field.label)}>
              <Input
                id={field.name}
                name={field.name}
                type={field.type}
                required={field.required}
                maxLength={field.maxLength}
                defaultValue={profile[field.name]}
                aria-invalid={state.fields?.includes(field.name) || undefined}
                className={invalidField}
              />
            </FormField>
          ))}
          <p className="text-xs text-stone-500 sm:col-span-2">{t("businessPublic")}</p>
        </div>
      )}

      <div className="flex flex-wrap items-center gap-4">
        <Button type="submit" size="sm" disabled={pending || !type}>
          {pending ? tAccount("saving") : tAccount("save")}
        </Button>
        <p role="status" className="text-sm">
          {!pending && state.status === "saved" && (
            <span className="text-green-700">{tAccount("saved")}</span>
          )}
          {!pending && state.status === "invalid" && (
            <span className="text-red-600">{tAccount("errorInvalid")}</span>
          )}
          {!pending && state.status === "failed" && (
            <span className="text-red-600">{tAccount("errorSave")}</span>
          )}
        </p>
      </div>
    </form>
  );
}
