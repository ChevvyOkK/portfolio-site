import { Badge } from "@/components/ui/badge";
import { getDictionary } from "@/content/i18n";
import { SKILLS } from "@/content/skills";
import type { Locale } from "@/lib/i18n";

function TechList({ ariaHidden }: { ariaHidden?: boolean }) {
  return (
    <div className="flex shrink-0 gap-3" aria-hidden={ariaHidden}>
      {SKILLS.map((skill) => (
        <Badge key={skill.name} variant="outline" className="shrink-0 whitespace-nowrap">
          {skill.name}
        </Badge>
      ))}
    </div>
  );
}

export function TechMarquee({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <div className="border-b border-border py-6" role="group" aria-label={dict.home.marqueeLabel}>
      <div className="group overflow-hidden">
        <div className="animate-marquee flex w-max gap-3 group-hover:[animation-play-state:paused]">
          <TechList />
          <TechList ariaHidden />
        </div>
      </div>
    </div>
  );
}
