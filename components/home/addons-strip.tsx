import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { PRICING_GROUPS } from "@/content/services";
import { localePath, type Locale } from "@/lib/i18n";

const FEATURED_ADDON_SLUGS = [
  "api-integration",
  "payments",
  "telegram-notify",
  "admin",
  "websockets",
  "i18n",
  "seo",
];

export function AddonsStrip({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { title, subtitle, viewAll } = dict.home.addons;
  const addonsGroup = PRICING_GROUPS.find((group) => group.id === "addons");
  const items = FEATURED_ADDON_SLUGS.map((slug) =>
    addonsGroup?.items.find((item) => item.slug === slug),
  ).filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <section className="border-b border-border py-16">
      <Container>
        <h2 className="text-xl font-semibold tracking-tight">{title}</h2>
        <p className="mt-1.5 text-sm text-muted">{subtitle}</p>

        <div className="mt-6 flex flex-wrap gap-2.5">
          {items.map((item) => (
            <span
              key={item.slug}
              className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-3.5 py-2 text-sm"
            >
              {item.title[locale]}
              <span className="text-muted">
                {dict.common.startingAt} ${item.startingPrice}
              </span>
            </span>
          ))}
        </div>

        <Link
          href={localePath(locale, "/services")}
          className="mt-6 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
        >
          {viewAll}
          <ArrowRight className="h-4 w-4" />
        </Link>
      </Container>
    </section>
  );
}
