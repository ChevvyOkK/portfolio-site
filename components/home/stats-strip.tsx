import { Container } from "@/components/ui/container";
import { getPortfolioStats } from "@/content/projects";
import { getDictionary } from "@/content/i18n";
import { pluralize, type Locale } from "@/lib/i18n";

export function StatsStrip({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const stats = getPortfolioStats();

  const items = [
    { value: stats.projects, forms: dict.home.stats.projects },
    { value: stats.technologies, forms: dict.home.stats.technologies },
    { value: stats.directions, forms: dict.home.stats.directions },
    { value: stats.demos, forms: dict.home.stats.demos },
  ];

  return (
    <section className="border-b border-border py-12">
      <Container>
        <div className="grid grid-cols-2 gap-8 sm:grid-cols-4">
          {items.map((item) => (
            <div key={item.forms.many} className="text-center">
              <p className="text-3xl font-semibold tracking-tight text-accent sm:text-4xl">
                {item.value}
              </p>
              <p className="mt-1 text-sm text-muted">{pluralize(locale, item.value, item.forms)}</p>
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}
