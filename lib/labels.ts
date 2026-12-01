import { type Locale, pluralize, type PluralForms } from "@/lib/i18n";

/** "5 проектов" / "5 projects". */
export function countLabel(locale: Locale, n: number, forms: PluralForms): string {
  return `${n} ${pluralize(locale, n, forms)}`;
}

/**
 * "238 + 44 теста": unit and integration counts joined, the noun agreeing with the
 * last number, as it would when read aloud.
 */
export function testsLabel(locale: Locale, tests: number[], forms: PluralForms): string {
  return `${tests.join(" + ")} ${pluralize(locale, tests[tests.length - 1], forms)}`;
}
