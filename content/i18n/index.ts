import type { Locale } from "@/lib/i18n";
import { en } from "./en";
import { ru, type Dictionary } from "./ru";

export type { Dictionary };

const DICTIONARIES: Record<Locale, Dictionary> = { ru, en };

export function getDictionary(locale: Locale): Dictionary {
  return DICTIONARIES[locale];
}
