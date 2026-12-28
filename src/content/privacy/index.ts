import "server-only";
import type { Locale } from "@/i18n/routing";
import { purchasePrivacy } from "./purchases";
import type { PrivacyPolicy } from "./types";
import de from "./de";
import en from "./en";
import es from "./es";
import lv from "./lv";
import no from "./no";
import ru from "./ru";
import zh from "./zh";

// Kept out of src/messages, because every page sends those files to the browser.
const privacyPolicies: Record<Locale, PrivacyPolicy> = { en, lv, ru, de, no, es, zh };

/** The policy describes purchase data only where people can actually buy. */
export function getPrivacyPolicy(value: string, payments: boolean): PrivacyPolicy {
  const locale = value in privacyPolicies ? (value as Locale) : "en";
  const policy = privacyPolicies[locale];
  if (!payments) return policy;

  const { outro, section } = purchasePrivacy[locale];
  const [company, collected, ...rest] = policy.sections;
  return { ...policy, sections: [company, { ...collected, outro: [outro] }, section, ...rest] };
}

/** Change this date whenever the policy text changes. */
export const PRIVACY_UPDATED = new Date("2026-12-28T14:30:00Z");
