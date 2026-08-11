import { notFound } from "next/navigation";
import { ArchitectureLayers } from "@/components/home/architecture-layers";
import { ContactCta } from "@/components/home/contact-cta";
import { Hero } from "@/components/home/hero";
import { ProjectShowcase } from "@/components/home/project-showcase";
import { StatsStrip } from "@/components/home/stats-strip";
import { TechMarquee } from "@/components/home/tech-marquee";
import { Reveal } from "@/components/motion/reveal";
import { PROJECT_COUNT } from "@/content/projects";
import { isLocale } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <Hero projectCount={PROJECT_COUNT} />
      <StatsStrip locale={locale} />
      <TechMarquee locale={locale} />
      <Reveal>
        <ProjectShowcase locale={locale} />
      </Reveal>
      <Reveal>
        <ArchitectureLayers />
      </Reveal>
      <Reveal>
        <ContactCta locale={locale} />
      </Reveal>
    </>
  );
}
