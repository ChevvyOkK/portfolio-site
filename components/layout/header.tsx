"use client";

import { Menu, X } from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import { useDictionary, useLocale } from "@/components/i18n/locale-provider";
import { ThemeToggle } from "@/components/theme/theme-toggle";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { localePath } from "@/lib/i18n";

export function Header() {
  const [open, setOpen] = useState(false);
  const locale = useLocale();
  const dict = useDictionary();
  const pathname = usePathname();

  const links = [
    { href: "/", label: dict.nav.home },
    { href: "/services", label: dict.nav.services },
    { href: "/projects", label: dict.nav.projects },
    { href: "/about", label: dict.nav.about },
    { href: "/contact", label: dict.nav.contact },
  ].map((link) => ({ ...link, href: localePath(locale, link.href) }));

  function isCurrent(href: string) {
    return href === localePath(locale, "/") ? pathname === href : pathname.startsWith(href);
  }

  return (
    <header className="bg-background/80 sticky top-0 z-40 border-b border-border backdrop-blur">
      <Container className="flex h-16 items-center justify-between">
        <Link
          href={localePath(locale, "/")}
          className="text-sm font-semibold tracking-tight"
          onClick={() => setOpen(false)}
        >
          {dict.site.shortName}
        </Link>

        <nav className="hidden items-center gap-6 md:flex">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              aria-current={isCurrent(link.href) ? "page" : undefined}
              className={cn(
                "text-sm transition-colors hover:text-foreground",
                isCurrent(link.href) ? "text-foreground" : "text-muted",
              )}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <LanguageSwitcher />
          <ThemeToggle />
          <Link href={localePath(locale, "/contact")} className={buttonVariants({ size: "sm" })}>
            {dict.nav.getQuote}
          </Link>
        </div>

        <button
          type="button"
          className="inline-flex h-9 w-9 items-center justify-center rounded-md text-foreground md:hidden"
          aria-label={open ? dict.nav.closeMenu : dict.nav.openMenu}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
        </button>
      </Container>

      {open && (
        <div className="border-t border-border md:hidden">
          <Container className="flex flex-col gap-4 py-4">
            <nav className="flex flex-col gap-3">
              {links.map((link) => (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={isCurrent(link.href) ? "page" : undefined}
                  className="text-sm text-muted transition-colors hover:text-foreground"
                  onClick={() => setOpen(false)}
                >
                  {link.label}
                </Link>
              ))}
            </nav>
            <div className="flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <LanguageSwitcher />
                <ThemeToggle />
              </div>
              <Link
                href={localePath(locale, "/contact")}
                className={buttonVariants({ size: "sm" })}
                onClick={() => setOpen(false)}
              >
                {dict.nav.getQuote}
              </Link>
            </div>
          </Container>
        </div>
      )}
    </header>
  );
}
