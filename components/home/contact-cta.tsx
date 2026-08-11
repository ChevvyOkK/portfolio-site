import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { localePath, type Locale } from "@/lib/i18n";

export function ContactCta({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);

  return (
    <section className="py-20">
      <Container className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{dict.home.cta.title}</h2>
        <p className="max-w-md text-muted">{dict.home.cta.body}</p>
        <Link href={localePath(locale, "/contact")} className={buttonVariants({ size: "lg" })}>
          {dict.home.cta.button}
        </Link>
      </Container>
    </section>
  );
}
