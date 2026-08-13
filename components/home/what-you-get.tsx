import { Check } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import type { Locale } from "@/lib/i18n";

export function WhatYouGet({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { title, items } = dict.home.whatYouGet;

  return (
    <section className="border-b border-border py-20">
      <Container>
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <ul className="mt-8 grid gap-x-8 gap-y-3 sm:grid-cols-2">
          {items.map((item) => (
            <li key={item} className="flex items-center gap-2.5 text-foreground">
              <Check className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
              {item}
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}
