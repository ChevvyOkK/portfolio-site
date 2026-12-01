import { notFound } from "next/navigation";
import { Districts } from "@/components/districts/panels";
import { CityExperience } from "@/components/hud/city-experience";
import { getContent } from "@/content/site";
import { CONTACT_EMAIL, GITHUB_URL, TELEGRAM_URL } from "@/lib/contact";
import { isLocale } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const content = getContent(locale);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: content.intro.name,
    jobTitle: content.intro.role,
    email: CONTACT_EMAIL,
    sameAs: [GITHUB_URL, TELEGRAM_URL],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <CityExperience>
        <Districts content={content} />
      </CityExperience>
    </>
  );
}
