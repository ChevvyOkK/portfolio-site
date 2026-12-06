"use client";

import Link from "next/link";
import { Fragment } from "react";
import { usePathname } from "next/navigation";
import type { Content } from "@/content/site";
import {
  format,
  LOCALE_LABELS,
  LOCALE_NAMES,
  LOCALES,
  switchLocalePath,
  type Locale,
} from "@/lib/i18n";
import { sceneHref, useSceneMode } from "@/lib/scene-preference";

export function LanguageSwitcher({
  locale: active,
  ui,
}: {
  locale: Locale;
  ui: Pick<Content["ui"], "languageLabel" | "languageSwitchTo">;
}) {
  const pathname = usePathname();
  const sceneMode = useSceneMode();

  return (
    <span role="group" aria-label={ui.languageLabel} className="lang-switch">
      {LOCALES.map((locale, i) => (
        <Fragment key={locale}>
          {i > 0 && <span aria-hidden="true">·</span>}
          <Link
            href={sceneHref(switchLocalePath(pathname, locale), sceneMode)}
            prefetch={false}
            hrefLang={locale}
            aria-current={locale === active ? "true" : undefined}
            // The visible code leads the name so voice control can target "RU" / "EN".
            aria-label={`${LOCALE_LABELS[locale]}: ${format(ui.languageSwitchTo, { name: LOCALE_NAMES[locale] })}`}
          >
            {LOCALE_LABELS[locale]}
          </Link>
        </Fragment>
      ))}
    </span>
  );
}
