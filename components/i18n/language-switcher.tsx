"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useLocaleContext } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/cn";
import { format, LOCALE_LABELS, LOCALE_NAMES, LOCALES, switchLocalePath } from "@/lib/i18n";

export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const { locale: active, content } = useLocaleContext();

  return (
    <div
      role="group"
      aria-label={content.ui.languageLabel}
      className={cn("lang-switch", className)}
    >
      {LOCALES.map((locale) => {
        const isActive = locale === active;
        return (
          <Link
            key={locale}
            href={switchLocalePath(pathname, locale)}
            hrefLang={locale}
            aria-current={isActive ? "true" : undefined}
            aria-label={format(content.ui.languageSwitchTo, { name: LOCALE_NAMES[locale] })}
            className="lang-switch-item"
          >
            {LOCALE_LABELS[locale]}
          </Link>
        );
      })}
    </div>
  );
}
