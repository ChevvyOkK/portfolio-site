"use client";

import dynamic from "next/dynamic";
import Image from "next/image";
import { useEffect, useState } from "react";
import type { SceneProps } from "@/components/game/scene-canvas";
import type { Locale } from "@/lib/i18n";
import { COMPACT_VIEW } from "@/lib/use-media-query";

const SceneCanvas = dynamic(() => import("@/components/game/scene-canvas"), { ssr: false });

type StageProps = Omit<SceneProps, "onReady"> & {
  locale: Locale;
  alt: string;
  enabled: boolean;
  immediate: boolean;
};

export function Stage({ locale, alt, label, enabled, immediate, ...scene }: StageProps) {
  const [loaded, setLoaded] = useState(false);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    if (!enabled || immediate) return;
    let cancelIdle: (() => void) | undefined;
    function schedule() {
      if (typeof window.requestIdleCallback === "function") {
        const idle = window.requestIdleCallback(() => setLoaded(true), { timeout: 1500 });
        cancelIdle = () => window.cancelIdleCallback(idle);
      } else {
        const timer = setTimeout(() => setLoaded(true), 0);
        cancelIdle = () => clearTimeout(timer);
      }
    }
    if (document.readyState === "complete") schedule();
    else window.addEventListener("load", schedule, { once: true });
    return () => {
      window.removeEventListener("load", schedule);
      cancelIdle?.();
    };
  }, [enabled, immediate]);

  const mountCanvas = enabled && (immediate || loaded);
  const active = mountCanvas && ready;

  return (
    <section
      className="stage"
      aria-label={label}
      data-stage={enabled ? (active ? "webgl" : "loading") : "static"}
    >
      <picture>
        <source
          media={COMPACT_VIEW}
          type="image/webp"
          srcSet={`/scene/still-${locale}-mobile.webp`}
        />
        <source type="image/webp" srcSet={`/scene/still-${locale}.webp`} />
        <Image
          src={`/scene/still-${locale}.jpg`}
          alt={alt}
          aria-hidden={active || undefined}
          width={1600}
          height={900}
          unoptimized
          fetchPriority="high"
          loading="eager"
        />
      </picture>
      {mountCanvas && (
        <div className="stage-live" aria-hidden={!active || undefined}>
          <SceneCanvas {...scene} label={label} onReady={() => setReady(true)} />
        </div>
      )}
    </section>
  );
}
