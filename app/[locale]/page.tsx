import { notFound } from "next/navigation";
import { AboutTeaser } from "@/components/home/about-teaser";
import { AddonsStrip } from "@/components/home/addons-strip";
import { AiRescue } from "@/components/home/ai-rescue";
import { FeaturedWork } from "@/components/home/featured-work";
import { FinalCta } from "@/components/home/final-cta";
import { Hero } from "@/components/home/hero";
import { HowItWork } from "@/components/home/how-it-work";
import { ServicesGrid } from "@/components/home/services-grid";
import { WhatYouGet } from "@/components/home/what-you-get";
import { Reveal } from "@/components/motion/reveal";
import { isLocale } from "@/lib/i18n";

export default async function Home({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  return (
    <>
      <Hero />
      <Reveal>
        <ServicesGrid locale={locale} />
      </Reveal>
      <Reveal>
        <FeaturedWork locale={locale} />
      </Reveal>
      <Reveal>
        <AddonsStrip locale={locale} />
      </Reveal>
      <Reveal>
        <AiRescue locale={locale} />
      </Reveal>
      <Reveal>
        <HowItWork />
      </Reveal>
      <Reveal>
        <WhatYouGet locale={locale} />
      </Reveal>
      <Reveal>
        <AboutTeaser locale={locale} />
      </Reveal>
      <Reveal>
        <FinalCta locale={locale} />
      </Reveal>
    </>
  );
}
