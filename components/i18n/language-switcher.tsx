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
      className={cn("border-rule inline-flex border font-mono text-xs", className)}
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
            className={cn(
              "flex min-h-9 min-w-9 items-center justify-center px-2.5 transition-colors",
              isActive ? "bg-ink font-semibold text-white" : "text-muted hover:text-ink",
            )}
          >
            {LOCALE_LABELS[locale]}
          </Link>
        );
      })}
    </div>
  );
}
