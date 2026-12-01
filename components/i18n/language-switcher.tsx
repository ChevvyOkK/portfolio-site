"use client";

import Link from "next/link";
import { Fragment } from "react";
import { usePathname } from "next/navigation";
import { useLocaleContext } from "@/components/i18n/locale-provider";
import { format, LOCALE_LABELS, LOCALE_NAMES, LOCALES, switchLocalePath } from "@/lib/i18n";

export function LanguageSwitcher() {
  const pathname = usePathname();
  const { locale: active, content } = useLocaleContext();

  return (
    <span role="group" aria-label={content.ui.languageLabel} className="lang-switch">
      {LOCALES.map((locale, i) => (
        <Fragment key={locale}>
          {i > 0 && <span aria-hidden="true">·</span>}
          <Link
            href={switchLocalePath(pathname, locale)}
            hrefLang={locale}
            aria-current={locale === active ? "true" : undefined}
            // The visible code leads the name so voice control can target "RU" / "EN".
            aria-label={`${LOCALE_LABELS[locale]}: ${format(content.ui.languageSwitchTo, { name: LOCALE_NAMES[locale] })}`}
          >
            {LOCALE_LABELS[locale]}
          </Link>
        </Fragment>
      ))}
    </span>
  );
}
