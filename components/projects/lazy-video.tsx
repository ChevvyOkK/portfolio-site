"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";
const subscribe = (notify: () => void) => {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", notify);
  return () => media.removeEventListener("change", notify);
};
const reducedMotion = () => window.matchMedia(QUERY).matches;

/**
 * Silent looping clip that only loads and plays while it is on screen.
 * With prefers-reduced-motion it stays a still poster. The page is a plain
 * document, so this does not touch the 3D home.
 */
export function LazyVideo({
  src,
  poster,
  label,
  width = 1280,
  height = 720,
}: {
  src: string;
  poster: string;
  label: string;
  width?: number;
  height?: number;
}) {
  const ref = useRef<HTMLVideoElement>(null);
  // Server render and hydration assume reduced motion: poster with controls until proven otherwise.
  const still = useSyncExternalStore(subscribe, reducedMotion, () => true);

  useEffect(() => {
    const video = ref.current;
    if (!video) return;
    if (still || typeof IntersectionObserver === "undefined") return;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) void video.play().catch(() => {});
        else video.pause();
      },
      { rootMargin: "100px" },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, [still]);

  return (
    <video
      ref={ref}
      className="live-video"
      width={width}
      height={height}
      poster={poster}
      preload="none"
      muted
      loop
      playsInline
      aria-label={label}
      controls={still}
    >
      <source src={src} type="video/mp4" />
    </video>
  );
}
