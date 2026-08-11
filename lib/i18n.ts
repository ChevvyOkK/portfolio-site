export const LOCALES = ["ru", "en"] as const;

export type Locale = (typeof LOCALES)[number];

export const DEFAULT_LOCALE: Locale = "ru";

/** Short labels for the language switcher. */
export const LOCALE_LABELS: Record<Locale, string> = {
  ru: "RU",
  en: "EN",
};

/** Full names, used in `aria-label`s and `hreflang` announcements. */
export const LOCALE_NAMES: Record<Locale, string> = {
  ru: "Русский",
  en: "English",
};

/** Value for the `lang` attribute and for Open Graph `locale`. */
export const HTML_LANG: Record<Locale, string> = { ru: "ru", en: "en" };
export const OG_LOCALE: Record<Locale, string> = { ru: "ru_RU", en: "en_US" };

export type Localized<T> = Record<Locale, T>;

export function isLocale(value: string | undefined | null): value is Locale {
  return value === "ru" || value === "en";
}

/** Prefixes an app-relative path with the locale segment: ("en", "/projects") -> "/en/projects". */
export function localePath(locale: Locale, path = "/"): string {
  const normalized = path === "/" ? "" : path.startsWith("/") ? path : `/${path}`;
  return `/${locale}${normalized}`;
}

/**
 * Swaps the locale segment of an already-rendered pathname, keeping the rest of the
 * route intact — so the language switcher lands on the same page, not on the home page.
 */
export function switchLocalePath(pathname: string, locale: Locale): string {
  const segments = pathname.split("/").filter(Boolean);
  if (segments.length > 0 && isLocale(segments[0])) {
    segments[0] = locale;
    return `/${segments.join("/")}`;
  }
  return localePath(locale, pathname);
}

export type PluralForms = {
  one: string;
  few: string;
  many: string;
};

/**
 * Russian has three plural forms (1 / 2-4 / 0,5-20 with the usual 11-14 exception);
 * English only needs singular vs plural, so it reads `one` and `many`.
 */
export function pluralize(locale: Locale, n: number, forms: PluralForms): string {
  if (locale === "en") return n === 1 ? forms.one : forms.many;

  const mod10 = n % 10;
  const mod100 = n % 100;
  if (mod10 === 1 && mod100 !== 11) return forms.one;
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return forms.few;
  return forms.many;
}

/** Fills `{name}` placeholders — dictionaries stay plain data so they can cross to the client. */
export function format(template: string, values: Record<string, string | number>): string {
  return template.replace(/\{(\w+)\}/g, (match, key: string) =>
    key in values ? String(values[key]) : match,
  );
}
