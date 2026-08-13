import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Badge } from "@/components/ui/badge";
import { Container } from "@/components/ui/container";
import { getAboutContent } from "@/content/about";
import { getDictionary } from "@/content/i18n";
import { SKILLS } from "@/content/skills";
import { localePath, type Locale } from "@/lib/i18n";

export function AboutTeaser({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const about = getAboutContent(locale);
  const stackNames = [...new Set(SKILLS.map((skill) => skill.name))];

  return (
    <section className="border-b border-border py-20">
      <Container className="grid gap-8 lg:grid-cols-[1.4fr_1fr] lg:items-start">
        <div>
          <p className="text-sm font-medium tracking-widest text-muted uppercase">
            {dict.about.eyebrow}
          </p>
          <p className="mt-3 max-w-xl text-lg text-muted">{about.lead[0]}</p>
          <Link
            href={localePath(locale, "/about")}
            className="mt-4 inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-foreground"
          >
            {dict.nav.about}
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        <div className="flex flex-wrap content-start gap-1.5">
          {stackNames.map((name) => (
            <Badge key={name} variant="outline">
              {name}
            </Badge>
          ))}
        </div>
      </Container>
    </section>
  );
}
