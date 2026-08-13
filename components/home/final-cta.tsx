import Link from "next/link";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { cn } from "@/lib/cn";
import { TELEGRAM_URL } from "@/lib/contact";
import { localePath, type Locale } from "@/lib/i18n";

export function FinalCta({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { title, body, buttonTelegram, buttonQuote } = dict.home.finalCta;

  return (
    <section className="py-20">
      <Container className="flex flex-col items-center gap-4 text-center">
        <h2 className="text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
        <p className="max-w-md text-muted">{body}</p>
        <div className="mt-2 flex flex-wrap items-center justify-center gap-3">
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ size: "lg" })}
          >
            {buttonTelegram}
          </a>
          <Link
            href={localePath(locale, "/contact")}
            className={cn(buttonVariants({ variant: "secondary", size: "lg" }))}
          >
            {buttonQuote}
          </Link>
        </div>
      </Container>
    </section>
  );
}
