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
      <ul className="bg-line border-line grid gap-px border sm:grid-cols-2 lg:grid-cols-4">
        {others.items.map((item) => (
          <li key={item.name} className="bg-ink">
            <a
              href={item.url}
              className="hover:bg-panel focus-visible:bg-panel flex h-full flex-col gap-3 p-5 transition-colors"
            >
              <span className="font-mono text-sm font-semibold break-words">{item.name} ↗</span>
              <span className="text-muted flex-1 text-sm">{item.description}</span>
              <span className="text-teal font-mono text-xs">{item.tech}</span>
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
      <ol className="border-line bg-line grid gap-px border md:grid-cols-2">
        {craft.items.map((item, i) => (
          <li key={item.title} className="bg-ink p-6 sm:p-8">
            <Reveal delay={i * 0.06}>
              <p className="text-amber font-mono text-sm">{String(i + 1).padStart(2, "0")}</p>
              <h3 className="mt-3 font-mono text-lg font-semibold text-balance">{item.title}</h3>
              <p className="text-muted mt-3">{item.text}</p>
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
      <dl className="border-line divide-line divide-y border font-mono text-sm">
        {stack.groups.map((group) => (
          <div key={group.label} className="grid gap-2 p-4 sm:grid-cols-[10rem_1fr] sm:p-5">
            <dt className="text-teal">{group.label}</dt>
            <dd className="flex flex-wrap gap-x-5 gap-y-1">
              {group.items.map((item) => (
                <span key={item}>{item}</span>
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
      <div className="border-amber border p-6 sm:p-12">
        <p className="text-amber font-mono text-xs tracking-wider uppercase">{contact.kicker}</p>
        <h2
          id="contact-title"
          className="mt-3 font-mono text-4xl font-bold tracking-tight sm:text-6xl"
        >
          {contact.title}
        </h2>
        <p className="mt-5 max-w-xl text-lg">{contact.text}</p>
        <p className="text-muted mt-3 max-w-xl">{contact.about}</p>
        <div className="mt-8 flex flex-col gap-3 font-mono text-base sm:flex-row sm:flex-wrap sm:gap-4">
          <a
            href={TELEGRAM_URL}
            className="bg-amber text-ink hover:bg-fg inline-flex min-h-12 items-center px-6 font-semibold"
          >
            {contact.note} {TELEGRAM_HANDLE} ↗
          </a>
          <a
            href={`mailto:${CONTACT_EMAIL}`}
            className="border-fg/40 hover:border-amber hover:text-amber inline-flex min-h-12 items-center border px-6 break-all"
          >
            {CONTACT_EMAIL}
          </a>
          <a
            href={GITHUB_URL}
            className="border-fg/40 hover:border-amber hover:text-amber inline-flex min-h-12 items-center border px-6"
          >
            github.com/ChevvyOkK ↗
          </a>
        </div>
      </div>
    </section>
  );
}
