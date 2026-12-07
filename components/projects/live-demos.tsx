import { LazyVideo } from "@/components/projects/lazy-video";
import { liveDemoCopy, liveDemos } from "@/content/live-demos";
import { repoUrl } from "@/lib/contact";
import type { Locale } from "@/lib/i18n";

/** "Try it live": demo clips with a one-line hint and a link to each running demo. */
export function LiveDemos({ locale }: { locale: Locale }) {
  const labels = liveDemoCopy[locale];

  return (
    <section aria-labelledby="pg-live">
      <h2 id="pg-live">{labels.title}</h2>
      <p className="live-sub">{labels.sub}</p>
      <ul className="pg-grid live-grid">
        {liveDemos.map((demo) => {
          const copy = demo.copy[locale];
          return (
            <li className="live-card" key={demo.id}>
              <LazyVideo
                src={`/media/${demo.media}.mp4`}
                poster={`/media/${demo.media}.jpg`}
                label={copy.alt}
              />
              <h3>{demo.name}</h3>
              <p>{copy.try}</p>
              <div className="acts">
                <a className="demo" href={demo.href} rel="noreferrer">
                  {labels.open} ↗<span className="sr-only"> — {demo.name}</span>
                </a>
                <a href={repoUrl(demo.id)} rel="noreferrer">
                  {locale === "ru" ? "Код" : "Code"}
                  <span className="sr-only"> — {demo.name}</span>
                </a>
              </div>
            </li>
          );
        })}
      </ul>
    </section>
  );
}
