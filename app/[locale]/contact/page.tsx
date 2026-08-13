import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Mail, Send } from "lucide-react";
import { QuoteForm } from "@/components/contact/quote-form";
import { GithubIcon } from "@/components/icons/github-icon";
import { Card } from "@/components/ui/card";
import { Container } from "@/components/ui/container";
import { getDictionary } from "@/content/i18n";
import { CONTACT_EMAIL, GITHUB_URL, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/contact";
import { isLocale } from "@/lib/i18n";
import { localeAlternates } from "@/lib/site";

type ContactPageProps = { params: Promise<{ locale: string }> };

export async function generateMetadata({ params }: ContactPageProps): Promise<Metadata> {
  const { locale } = await params;
  if (!isLocale(locale)) return {};

  const dict = getDictionary(locale);

  return {
    title: dict.contact.title,
    description: dict.contact.lead,
    alternates: localeAlternates(locale, "/contact"),
  };
}

export default async function ContactPage({ params }: ContactPageProps) {
  const { locale } = await params;
  if (!isLocale(locale)) notFound();

  const dict = getDictionary(locale);

  const methods = [
    {
      label: "Telegram",
      value: TELEGRAM_HANDLE,
      href: TELEGRAM_URL,
      icon: Send,
      description: dict.contact.methods.telegram,
    },
    {
      label: dict.contact.emailLabel,
      value: CONTACT_EMAIL,
      href: `mailto:${CONTACT_EMAIL}`,
      icon: Mail,
      description: dict.contact.methods.email,
    },
    {
      label: "GitHub",
      value: dict.contact.githubValue,
      href: GITHUB_URL,
      icon: GithubIcon,
      description: dict.contact.methods.github,
    },
  ];

  return (
    <Container className="flex-1 py-20">
      <p className="text-sm font-medium tracking-widest text-muted uppercase">
        {dict.contact.eyebrow}
      </p>
      <h1 className="mt-3 max-w-xl text-3xl font-semibold tracking-tight sm:text-4xl">
        {dict.contact.title}
      </h1>
      <p className="mt-3 max-w-xl text-muted">{dict.contact.lead}</p>

      <div className="mt-10 grid gap-4 sm:grid-cols-3">
        {methods.map((method) => (
          <a key={method.label} href={method.href} target="_blank" rel="noopener noreferrer">
            <Card interactive className="flex h-full flex-col gap-3">
              <method.icon className="h-5 w-5 text-accent" />
              <div>
                <p className="font-semibold">{method.label}</p>
                <p className="text-sm text-muted">{method.value}</p>
              </div>
              <p className="mt-auto text-sm text-muted">{method.description}</p>
            </Card>
          </a>
        ))}
      </div>

      <p className="mt-8 max-w-xl text-sm text-muted">{dict.contact.note}</p>

      <div className="mt-10 max-w-2xl">
        <QuoteForm />
      </div>
    </Container>
  );
}
