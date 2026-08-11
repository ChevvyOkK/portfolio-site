"use client";

import Link from "next/link";
import { useDictionary, useLocale } from "@/components/i18n/locale-provider";
import { usePerspective } from "@/components/perspective/perspective-provider";
import { CursorSpotlight } from "@/components/spotlight/cursor-spotlight";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { cn } from "@/lib/cn";
import { format, localePath } from "@/lib/i18n";

export function Hero({ projectCount }: { projectCount: number }) {
  const { perspective } = usePerspective();
  const locale = useLocale();
  const dict = useDictionary();
  const copy = dict.home.hero[perspective];

  return (
    <CursorSpotlight className="border-b border-border">
      <Container className="flex flex-col items-center gap-6 py-28 text-center sm:py-36">
        <p className="text-sm font-medium tracking-widest text-muted uppercase">
          {dict.home.hero.eyebrow}
        </p>
        <h1 className="max-w-3xl text-4xl font-semibold text-balance tracking-tight sm:text-6xl">
          {copy.title}
        </h1>
        <p className="max-w-xl text-lg text-muted">
          {format(copy.subtitle, { count: projectCount })}
        </p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <Link href={localePath(locale, "/projects")} className={buttonVariants({ size: "lg" })}>
            {dict.home.hero.ctaPrimary}
          </Link>
          <Link
            href={localePath(locale, "/contact")}
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            {dict.home.hero.ctaSecondary}
          </Link>
        </div>
      </Container>
    </CursorSpotlight>
  );
}
