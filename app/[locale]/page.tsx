import { notFound } from "next/navigation";
import { PipelineStage } from "@/components/scene/pipeline-stage";
import { DupeLab } from "@/components/sections/dupe-lab";
import { Contact, Craft, OtherProjects, Stack } from "@/components/sections/info";
import { Projects } from "@/components/sections/projects";
import { getContent } from "@/content/site";
import { isLocale } from "@/lib/i18n";
import { CONTACT_EMAIL, GITHUB_URL, TELEGRAM_URL } from "@/lib/contact";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: content.hero.name,
    jobTitle: content.hero.role,
    email: CONTACT_EMAIL,
    sameAs: [GITHUB_URL, TELEGRAM_URL],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <PipelineStage />
      <DupeLab content={content} />
      <Projects content={content} />
      <OtherProjects content={content} />
      <Craft content={content} />
      <Stack content={content} />
      <Contact content={content} />
    </>
  );
}
