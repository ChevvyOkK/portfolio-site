import type { Content } from "@/content/site";
import { GITHUB_URL } from "@/lib/contact";

export function Footer({ content }: { content: Content }) {
  return (
    <footer className="border-line border-t">
      <div className="text-muted mx-auto flex max-w-6xl flex-col gap-3 px-4 py-8 font-mono text-xs sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p>{content.footer.text}</p>
        <div className="flex gap-5">
          <a href={GITHUB_URL} className="hover:text-fg">
            GitHub
          </a>
          <a href="#top" className="hover:text-fg">
            {content.footer.top} ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
