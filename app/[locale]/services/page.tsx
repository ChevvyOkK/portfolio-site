import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Card } from "@/components/ui/card";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { PRICING_GROUPS } from "@/content/services";
import { isLocale, localePath, type Locale } from "@/lib/i18n";
import { localeAlternates } from "@/lib/site";

type ServicesPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: ServicesPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return {
    title: dict.services.title,
    description: dict.services.subtitle,
    alternates: localeAlternates(locale, "/services"),
  };
}

function PriceTag({ locale, price }: { locale: Locale; price: number }) {
  const dict = getDictionary(locale);
  return (
    <p className="shrink-0 text-right">
      <span className="block text-xs text-muted">{dict.services.startingAt}</span>
      <span className="text-lg font-semibold text-foreground">${price}</span>
    </p>
  );
}

export default async function ServicesPage({ params }: ServicesPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  return (
    <Container className="flex-1 py-20">
      <p className="text-sm font-medium tracking-widest text-muted uppercase">
        {dict.services.eyebrow}
      </p>
      <h1 className="mt-3 max-w-2xl text-3xl font-semibold tracking-tight sm:text-4xl">
        {dict.services.title}
      </h1>
      <p className="mt-3 max-w-xl text-muted">{dict.services.subtitle}</p>

      <div className="mt-14 space-y-14">
        {PRICING_GROUPS.map((group) => (
          <section key={group.id}>
            <h2 className="text-lg font-semibold tracking-tight">{group.title[locale]}</h2>
            <div className="mt-5 grid gap-3 sm:grid-cols-2">
              {group.items.map((item) => (
                <Card key={item.slug} className="flex items-start justify-between gap-4">
                  <div>
                    <h3 className="font-medium text-foreground">{item.title[locale]}</h3>
                    {item.description && (
                      <p className="mt-1.5 text-sm text-muted">{item.description[locale]}</p>
                    )}
                  </div>
                  <PriceTag locale={locale} price={item.startingPrice} />
                </Card>
              ))}
            </div>
          </section>
        ))}
      </div>

      <div className="mt-16 max-w-2xl rounded-lg border border-border bg-surface p-6 text-sm text-muted">
        {dict.services.disclaimer}
      </div>

      <div className="mt-10 text-center">
        <Link href={localePath(locale, "/contact")} className={buttonVariants({ size: "lg" })}>
          {dict.services.cta}
        </Link>
      </div>
    </Container>
  );
}
