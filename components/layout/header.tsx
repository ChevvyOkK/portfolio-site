import { LanguageSwitcher } from "@/components/i18n/language-switcher";
import type { Content } from "@/content/site";

const LINKS = ["lab", "work", "other", "craft", "stack", "contact"] as const;

export function Header({ content }: { content: Content }) {
  return (
    <header className="border-line/80 bg-ink/80 fixed inset-x-0 top-0 z-40 border-b backdrop-blur-md">
      <div className="mx-auto flex h-14 max-w-6xl items-center justify-between gap-4 px-4 sm:px-6">
        <a href="#top" className="font-mono text-sm font-semibold tracking-tight">
          <span className="text-amber">&gt;</span> p.dounar
          <span className="text-amber animate-pulse motion-reduce:animate-none">_</span>
        </a>
        <nav aria-label={content.ui.navLabel} className="hidden items-center gap-5 md:flex">
          {LINKS.map((key) => (
            <a
              key={key}
              href={`#${key}`}
              className="text-muted hover:text-fg font-mono text-xs uppercase tracking-wider transition-colors"
            >
              {content.ui.nav[key]}
            </a>
          ))}
        </nav>
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="text-ink bg-amber inline-flex min-h-9 items-center rounded-md px-3 font-mono text-xs font-semibold md:hidden"
          >
            {content.ui.nav.contact}
          </a>
          <LanguageSwitcher />
        </div>
      </div>
    </header>
  );
}
