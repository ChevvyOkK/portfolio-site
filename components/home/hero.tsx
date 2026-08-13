"use client";

import Link from "next/link";
import { useDictionary, useLocale } from "@/components/i18n/locale-provider";
import { CursorSpotlight } from "@/components/spotlight/cursor-spotlight";
import { Badge } from "@/components/ui/badge";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { CORE_STACK } from "@/content/skills";
import { cn } from "@/lib/cn";
import { localePath } from "@/lib/i18n";

export function Hero() {
  const locale = useLocale();
  const dict = useDictionary();
  const hero = dict.home.hero;

  return (
    <CursorSpotlight className="border-b border-border">
      <Container className="flex flex-col items-center gap-6 py-24 text-center sm:py-32">
        <span className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-1.5 text-xs font-medium text-muted">
          <span className="h-1.5 w-1.5 rounded-full bg-emerald-500" aria-hidden="true" />
          {hero.status}
        </span>

        <h1 className="max-w-3xl text-4xl font-semibold text-balance tracking-tight sm:text-6xl">
          {hero.title}
        </h1>
        <p className="max-w-xl text-lg text-muted">{hero.subtitle}</p>

        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link href={localePath(locale, "/contact")} className={buttonVariants({ size: "lg" })}>
            {hero.ctaPrimary}
          </Link>
          <Link
            href={localePath(locale, "/projects")}
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            {hero.ctaSecondary}
          </Link>
        </div>

        <div className="mt-4 flex max-w-xl flex-wrap items-center justify-center gap-2">
          {CORE_STACK.map((tech) => (
            <Badge key={tech} variant="outline">
              {tech}
            </Badge>
          ))}
        </div>
      </Container>
    </CursorSpotlight>
  );
}
