import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { SERVICE_CARDS } from "@/content/services";
import { localePath, type Locale } from "@/lib/i18n";

export function ServicesGrid({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { eyebrow, title, subtitle, viewAll } = dict.home.services;

  return (
    <section id="services" className="border-b border-border py-20">
      <Container>
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-sm font-medium tracking-widest text-muted uppercase">{eyebrow}</p>
            <h2 className="mt-3 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
            <p className="mt-2 max-w-xl text-muted">{subtitle}</p>
          </div>
          <Link
            href={localePath(locale, "/services")}
            className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            {viewAll}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {SERVICE_CARDS.map((service) => (
            <Link key={service.slug} href={localePath(locale, "/services")} className="block h-full">
              <Card interactive className="flex h-full flex-col gap-4">
                <div>
                  <h3 className="text-lg font-semibold">{service.title[locale]}</h3>
                  <p className="mt-2 text-sm text-muted">{service.description[locale]}</p>
                </div>
                <div className="mt-auto flex flex-wrap gap-1.5 pt-2">
                  {service.examples[locale].map((example) => (
                    <span
                      key={example}
                      className="rounded-full bg-surface-hover px-2.5 py-1 text-xs text-muted"
                    >
                      {example}
                    </span>
                  ))}
                </div>
                <p className="text-sm text-muted">
                  {dict.common.startingAt}{" "}
                  <span className="text-base font-semibold text-foreground">
                    ${service.startingPrice}
                  </span>
                </p>
              </Card>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
