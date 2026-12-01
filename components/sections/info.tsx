import { Reveal } from "@/components/motion/reveal";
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
      <ul className="border-ink/15 divide-ink/15 divide-y border-y">
        {others.items.map((item) => (
          <li key={item.name}>
            <a
              href={item.url}
              className="hover:bg-paper-alt group grid gap-2 px-2 py-4 transition-colors sm:grid-cols-[14rem_1fr_auto] sm:items-center sm:gap-6 sm:px-4"
            >
              <span className="font-display text-ink text-base font-bold">{item.name}</span>
              <span className="text-muted text-sm">{item.description}</span>
              <span className="flex items-center justify-between gap-4 font-mono text-xs sm:justify-end">
                <span className="text-teal">{item.tech}</span>
                <span className="text-ink transition-transform group-hover:translate-x-1">↗</span>
              </span>
            </a>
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
      <ol className="border-ink/15 grid border-t border-l md:grid-cols-2">
        {craft.items.map((item, i) => (
          <li key={item.title} className="border-ink/15 border-r border-b p-6 sm:p-8">
            <Reveal delay={i * 0.05}>
              <p className="text-accent font-mono text-xs font-bold">
                {String(i + 1).padStart(2, "0")}
              </p>
              <h3 className="font-display text-ink mt-3 text-xl font-bold text-balance">
                {item.title}
              </h3>
              <p className="text-muted mt-3 text-sm leading-relaxed sm:text-base">{item.text}</p>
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
      <dl className="border-ink/15 divide-ink/15 divide-y border-y font-mono text-sm">
        {stack.groups.map((group) => (
          <div key={group.label} className="grid gap-3 py-4 sm:grid-cols-[12rem_1fr] sm:py-5">
            <dt className="text-accent flex items-center text-xs font-semibold uppercase tracking-wider">
              {group.label}
            </dt>
            <dd className="flex flex-wrap gap-2">
              {group.items.map((item) => (
                <span
                  key={item}
                  className="border-rule bg-paper-alt text-ink border px-2.5 py-1 text-xs"
                >
                  {item}
                </span>
              ))}
            </dd>
          </div>
        ))}
      </dl>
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
      <div className="bg-ink text-paper border-ink border p-7 shadow-[12px_12px_0_0_#d5cec0] sm:p-14">
        <p className="text-accent font-mono text-xs tracking-wider uppercase">{contact.kicker}</p>
        <h2
          id="contact-title"
          className="font-display mt-3 text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {contact.title}
        </h2>
        <p className="mt-5 max-w-xl text-lg text-slate-200">{contact.text}</p>
        <p className="mt-2 max-w-xl text-sm text-slate-400">{contact.about}</p>
        <div className="mt-8 flex flex-col gap-3 font-mono text-sm sm:flex-row sm:flex-wrap sm:gap-3.5">
          <a
            href={TELEGRAM_URL}
            className="bg-accent inline-flex min-h-12 items-center px-6 font-semibold text-white transition hover:brightness-110"
          >
            {contact.note} {TELEGRAM_HANDLE} ↗
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="inline-flex min-h-12 items-center border border-white/25 px-6 text-white break-all transition-colors hover:border-white"
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href={GITHUB_URL}
            className="inline-flex min-h-12 items-center border border-white/25 px-6 text-white transition-colors hover:border-white"
          >
            github.com/ChevvyOkK ↗
          </a>
          <a
            href="/cv/Pavel_Dounar_CV_RU.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center border border-[#3be8c6]/50 bg-[#3be8c6]/10 px-5 font-semibold text-[#3be8c6] transition-colors hover:bg-[#3be8c6] hover:text-ink"
          >
            {contact.cvRu} ↓
          </a>
          <a
            href="/cv/Pavel_Dounar_CV_EN.pdf"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center border border-[#3be8c6]/50 bg-[#3be8c6]/10 px-5 font-semibold text-[#3be8c6] transition-colors hover:bg-[#3be8c6] hover:text-ink"
          >
            {contact.cvEn} ↓
          </a>
        </div>
      </div>
    </section>
  );
}
