"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useDictionary, useLocale } from "@/components/i18n/locale-provider";
import { cn } from "@/lib/cn";
import { format, LOCALE_LABELS, LOCALE_NAMES, LOCALES, switchLocalePath } from "@/lib/i18n";

/**
 * Real links, not a client-side toggle: every language has its own URL, so a shared
 * link keeps the language it was copied in and search engines can index both.
 */
export function LanguageSwitcher({ className }: { className?: string }) {
  const pathname = usePathname();
  const active = useLocale();
  const dict = useDictionary();

  return (
    <div
      aria-label={dict.language.label}
      className={cn(
        "inline-flex items-center gap-1 rounded-full border border-border bg-surface p-1",
        className,
      )}
    >
      {LOCALES.map((locale) => {
        const isActive = locale === active;

        return (
          <Link
            key={locale}
            href={switchLocalePath(pathname, locale)}
            hrefLang={locale}
            aria-current={isActive ? "true" : undefined}
            aria-label={format(dict.language.switchTo, { name: LOCALE_NAMES[locale] })}
            className={cn(
              "rounded-full px-2.5 py-1.5 text-xs font-medium transition-colors",
              isActive ? "bg-accent text-accent-foreground" : "text-muted hover:text-foreground",
            )}
          >
            {LOCALE_LABELS[locale]}
          </Link>
        );
      })}
    </div>
  );
}
