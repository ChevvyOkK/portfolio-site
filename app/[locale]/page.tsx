import { notFound } from "next/navigation";
import { GameMenu } from "@/components/game/game-menu";
import { getContent } from "@/content/site";
import { CONTACT_EMAIL, GITHUB_URL, TELEGRAM_URL } from "@/lib/contact";
import { isLocale } from "@/lib/i18n";

export default async function HomePage({ params }: { params: Promise<{ locale: string }> }) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();
  const { hero } = getContent(locale);

  const person = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: hero.name,
    jobTitle: "Developer",
    email: CONTACT_EMAIL,
    sameAs: [GITHUB_URL, TELEGRAM_URL],
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(person) }}
      />
      <GameMenu />
    </>
  );
}
