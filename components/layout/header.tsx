import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import type { Content } from "@/content/site";

const LINKS = ["lab", "work", "other", "craft", "stack", "contact"] as const;

export function Header({ content }: { content: Content }) {
  return (
    <header className="border-rule bg-paper/90 fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a
          href="#top"
          className="font-display text-ink text-base font-bold tracking-tight transition-opacity hover:opacity-70"
        >
          pavel dounar<span className="text-accent">.</span>
        </a>
        <nav aria-label={content.ui.navLabel} className="hidden items-center gap-6 md:flex">
          {LINKS.map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="text-muted hover:text-ink font-mono text-xs uppercase tracking-wider transition-colors"
            >
              {content.ui.nav[key]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="bg-ink inline-flex min-h-9 items-center px-3 font-mono text-xs font-semibold text-white md:hidden"
          >
            {content.ui.nav.contact}
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
