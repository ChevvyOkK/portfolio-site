import { Wrench } from "lucide-react";
import { buttonVariants } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { TELEGRAM_URL } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";

export function AiRescue({ locale }: { locale: Locale }) {
  const dict = getDictionary(locale);
  const { eyebrow, title, body, cta } = dict.home.aiRescue;

  return (
    <section className="border-b border-border py-20">
      <Container>
        <div className="flex flex-col items-start gap-5 rounded-lg border border-border bg-surface p-8 sm:p-10">
          <Wrench className="h-6 w-6 text-accent" aria-hidden="true" />
          <div>
            <p className="text-sm font-medium tracking-widest text-muted uppercase">{eyebrow}</p>
            <h2 className="mt-2 text-2xl font-semibold tracking-tight sm:text-3xl">{title}</h2>
          </div>
          <p className="max-w-2xl text-muted">{body}</p>
          <a
            href={TELEGRAM_URL}
            target="_blank"
            rel="noopener noreferrer"
            className={buttonVariants({ variant: "secondary" })}
          >
            {cta}
          </a>
        </div>
      </Container>
    </section>
  );
}
