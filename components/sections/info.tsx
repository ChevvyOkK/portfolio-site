import { Reveal } from "@/components/motion/reveal";
import { SpotlightCard } from "@/components/motion/spotlight-card";
import { SectionHead } from "@/components/sections/section-head";
import type { Content } from "@/content/site";
import { CONTACT_EMAIL, GITHUB_URL, TELEGRAM_HANDLE, TELEGRAM_URL } from "@/lib/contact";

export function OtherProjects({ content }: { content: Content }) {
  const { others } = content;
  return (
    <section
      id="other"
      aria-labelledby="other-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <SectionHead
        id="other-title"
        kicker={others.kicker}
        title={others.title}
        lead={others.lead}
      />
      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {others.items.map((item, i) => (
          <li key={item.name}>
            <Reveal delay={i * 0.03} className="h-full">
              <SpotlightCard className="h-full">
                <a
                  href={item.url}
                  className="flex h-full flex-col gap-3 p-5 transition-transform duration-200 hover:-translate-y-0.5"
                >
                  <span className="font-mono text-sm font-semibold break-words text-slate-100">
                    {item.name} <span className="text-amber">↗</span>
                  </span>
                  <span className="text-muted flex-1 text-sm leading-relaxed">
                    {item.description}
                  </span>
                  <span className="text-teal font-mono text-xs">{item.tech}</span>
                </a>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function Craft({ content }: { content: Content }) {
  const { craft } = content;
  return (
    <section
      id="craft"
      aria-labelledby="craft-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <SectionHead id="craft-title" kicker={craft.kicker} title={craft.title} lead={craft.lead} />
      <ol className="grid gap-4 md:grid-cols-2">
        {craft.items.map((item, i) => (
          <li key={item.title}>
            <Reveal delay={i * 0.06} className="h-full">
              <SpotlightCard className="h-full p-6 sm:p-8">
                <p className="text-amber font-mono text-xs font-semibold">
                  {String(i + 1).padStart(2, "0")}
                </p>
                <h3 className="font-display mt-3 text-lg font-bold text-balance sm:text-xl">
                  {item.title}
                </h3>
                <p className="text-muted mt-3 text-sm leading-relaxed sm:text-base">{item.text}</p>
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function Stack({ content }: { content: Content }) {
  const { stack } = content;
  return (
    <section
      id="stack"
      aria-labelledby="stack-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <SectionHead id="stack-title" kicker={stack.kicker} title={stack.title} />
      <SpotlightCard className="divide-line divide-y font-mono text-sm">
        {stack.groups.map((group) => (
          <div key={group.label} className="grid gap-3 p-4 sm:grid-cols-[12rem_1fr] sm:p-5">
            <dt className="text-teal flex items-center text-xs uppercase tracking-wider">
              {group.label}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="border-line bg-ink/80 hover:border-amber/50 rounded-md border px-2.5 py-1 text-xs text-slate-200 transition-colors"
                >
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </SpotlightCard>
    </section>
  );
}

export function Contact({ content }: { content: Content }) {
  const { contact } = content;
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="mx-auto max-w-6xl px-4 py-20 sm:px-6"
    >
      <SpotlightCard className="border-amber/40 p-6 sm:p-12">
        <p className="text-amber font-mono text-xs tracking-wider uppercase">{contact.kicker}</p>
        <h2
          id="contact-title"
          className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {contact.title}
        </h2>
        <p className="mt-5 max-w-xl text-lg text-slate-200">{contact.text}</p>
        <p className="text-muted mt-3 max-w-xl">{contact.about}</p>
        <div className="mt-8 flex flex-col gap-3 font-mono text-sm sm:flex-row sm:flex-wrap sm:gap-3.5">
          <a
            href={TELEGRAM_URL}
            className="bg-amber text-ink hover:bg-fg inline-flex min-h-12 items-center rounded-lg px-6 font-semibold transition-all hover:-translate-y-0.5"
          >
            {contact.note} {TELEGRAM_HANDLE} ↗
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="border-line bg-ink/80 hover:border-amber hover:text-amber inline-flex min-h-12 items-center rounded-lg border px-6 break-all transition-colors"
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href={GITHUB_URL}
            className="border-line bg-ink/80 hover:border-amber hover:text-amber inline-flex min-h-12 items-center rounded-lg border px-6 transition-colors"
          >
            github.com/ChevvyOkK ↗
          </a>
          <a
            href="/cv/Pavel_Dounar_CV_RU.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border-teal/40 bg-teal/10 text-teal hover:bg-teal hover:text-ink inline-flex min-h-12 items-center rounded-lg border px-5 font-semibold transition-colors"
          >
            {contact.cvRu} ↓
          </a>
          <a
            href="/cv/Pavel_Dounar_CV_EN.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="border-teal/40 bg-teal/10 text-teal hover:bg-teal hover:text-ink inline-flex min-h-12 items-center rounded-lg border px-5 font-semibold transition-colors"
          >
            {contact.cvEn} ↓
          </a>
        </div>
      </SpotlightCard>
    </section>
  );
}
