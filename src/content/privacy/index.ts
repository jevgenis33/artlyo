import "server-only";
import type { Locale } from "@/i18n/routing";
import type { PrivacyPolicy } from "./types";
import de from "./de";
import en from "./en";
import es from "./es";
import lv from "./lv";
import no from "./no";
import ru from "./ru";
import zh from "./zh";

// Kept out of src/messages, because every page sends those files to the browser.
export const privacyPolicies: Record<Locale, PrivacyPolicy> = { en, lv, ru, de, no, es, zh };

/** Change this date whenever the policy text changes. */
export const PRIVACY_UPDATED = new Date("2026-12-28T00:00:00Z");
