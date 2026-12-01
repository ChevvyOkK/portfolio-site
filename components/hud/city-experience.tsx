"use client";

import dynamic from "next/dynamic";
import { useCallback, useEffect, useRef, useState } from "react";
import type { Detail } from "@/components/city/city-base";
import { useLocaleContext } from "@/components/i18n/locale-provider";
import { Loader } from "@/components/hud/loader";
import { Minimap } from "@/components/hud/minimap";
import { StatusBar } from "@/components/hud/status-bar";
import { ZoneToast } from "@/components/hud/zone-toast";
import {
  DISTRICT_ORDER,
  FLOORS_PER_SYSTEM,
  LAST_STOP,
  type DistrictId,
  type LandmarkId,
} from "@/lib/city/layout";
import { cityState } from "@/lib/city/store";
import { format } from "@/lib/i18n";

const CityCanvas = dynamic(() => import("@/components/city/city-canvas"), { ssr: false });

type Mode = "pending" | "city" | "static";

/** Share of each district's scroll span where the camera rests before flying on. */
const DWELL = 0.42;

const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(Math.max((x - a) / (b - a), 0), 1);
  return t * t * (3 - 2 * t);
};

function detectMode(): { mode: Mode; detail: Detail } {
  const params = new URLSearchParams(window.location.search);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let webgl = false;
  try {
    const canvas = document.createElement("canvas");
    webgl = Boolean(canvas.getContext("webgl2") ?? canvas.getContext("webgl"));
  } catch {
    webgl = false;
  }
  const lite = window.innerWidth < 768 || (navigator.hardwareConcurrency ?? 8) <= 4;
  return {
    mode: reduced || !webgl || params.has("static") ? "static" : "city",
    detail: lite ? "lite" : "full",
  };
}

export function CityExperience({ children }: { children: React.ReactNode }) {
  const { content, locale } = useLocaleContext();
  const [mode, setMode] = useState<Mode>("pending");
  const [detail, setDetail] = useState<Detail>("full");
  const [ready, setReady] = useState(false);
  const [active, setActive] = useState<DistrictId>("intro");
  const [underground, setUnderground] = useState(false);
  const [panelsOff, setPanelsOff] = useState(false);
  const [floor, setFloor] = useState<{ index: number; x: number; y: number }>({
    index: -1,
    x: 0,
    y: 0,
  });
  const tops = useRef<number[]>([]);
  const dwell = useRef<number[]>([]);
  const panelsOffRef = useRef(false);

  useEffect(() => {
    const detected = detectMode();
    document.documentElement.dataset.mode = detected.mode;
    // One-time environment probe after hydration; it cannot be known on the server.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMode(detected.mode);
    setDetail(detected.detail);
  }, []);

  // Never keep the visitor on the loading screen: give up waiting after 12 s.
  useEffect(() => {
    if (mode !== "city") return;
    const id = window.setTimeout(() => setReady(true), 12_000);
    return () => window.clearTimeout(id);
  }, [mode]);

  const measure = useCallback(() => {
    tops.current = DISTRICT_ORDER.map((id) => {
      const el = document.getElementById(id);
      return el ? el.getBoundingClientRect().top + window.scrollY : 0;
    });
    // On phones panels scroll in the page flow, so the camera waits until the
    // panel has been read (its bottom reaches mid-screen) before flying on.
    const phone = window.innerWidth < 900;
    dwell.current = DISTRICT_ORDER.map((id, k) => {
      const next = tops.current[k + 1];
      const panel = document.querySelector(`#${id} .panel`);
      if (!phone || next === undefined || !panel) return DWELL;
      const bottom = panel.getBoundingClientRect().bottom + window.scrollY;
      const span = Math.max(1, next - tops.current[k]);
      return Math.min(
        Math.max((bottom - tops.current[k] - window.innerHeight * 0.5) / span, 0.2),
        0.85,
      );
    });
  }, []);

  const update = useCallback(() => {
    const t = tops.current;
    if (t.length === 0) return;
    const y = window.scrollY;
    let k = 0;
    while (k < LAST_STOP && y >= t[k + 1] - 1) k += 1;
    let progress = k;
    if (k < LAST_STOP) {
      const local = (y - t[k]) / Math.max(1, t[k + 1] - t[k]);
      progress = k + smooth(dwell.current[k] ?? DWELL, 1, local);
    }
    cityState.progress = progress;

    const wide = window.innerWidth >= 900;
    let shift = 0;
    document.querySelectorAll<HTMLElement>("[data-district]").forEach((el, i) => {
      const vis = 1 - smooth(0.06, 0.28, Math.abs(progress - i));
      el.style.setProperty("--vis", vis.toFixed(3));
      el.dataset.visible = vis > 0.05 ? "true" : "false";
      if (i !== LAST_STOP) shift = Math.max(shift, vis);
    });
    const off = panelsOffRef.current;
    // The final board sits at the bottom, so the picture moves up instead of right.
    const board = 1 - smooth(0.06, 0.28, Math.abs(progress - LAST_STOP));
    cityState.shift.x = wide && !off ? shift * Math.min(250, window.innerWidth * 0.17) : 0;
    cityState.shift.y = off
      ? 0
      : wide
        ? board * window.innerHeight * 0.24
        : window.innerHeight * 0.22;

    const nearest = DISTRICT_ORDER[Math.round(progress)];
    cityState.active = nearest;
    setActive(nearest);
  }, []);

  // Scroll -> progress, only in the WebGL mode; the static page scrolls normally.
  useEffect(() => {
    if (mode !== "city") return;
    measure();
    update();
    const onResize = () => {
      measure();
      update();
    };
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", onResize);
    };
  }, [mode, measure, update]);

  // Underground toast follows the camera height.
  useEffect(() => {
    if (mode !== "city") return;
    let raf = 0;
    let last = false;
    const tick = () => {
      const below = cityState.camera.y < -1.5;
      if (below !== last) {
        last = below;
        setUnderground(below);
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [mode]);

  const jumpTo = useCallback(
    (index: number) => {
      const i = Math.min(Math.max(index, 0), LAST_STOP);
      const id = DISTRICT_ORDER[i];
      if (mode !== "city") {
        document.getElementById(id)?.scrollIntoView({ behavior: "auto" });
        history.replaceState(null, "", `#${id}`);
        return;
      }
      measure();
      window.scrollTo({ top: tops.current[i] + 1, behavior: "smooth" });
      history.replaceState(null, "", `#${id}`);
    },
    [mode, measure],
  );

  const togglePanels = useCallback(
    (value?: boolean) => {
      setPanelsOff((current) => {
        const next = value ?? !current;
        panelsOffRef.current = next;
        document.documentElement.dataset.panels = next ? "off" : "on";
        return next;
      });
      requestAnimationFrame(update);
    },
    [update],
  );

  // Keyboard: 1-7 jump, arrows / A D step, Esc toggles the panels (city only).
  useEffect(() => {
    if (mode === "pending") return;
    const onKey = (e: KeyboardEvent) => {
      if (e.altKey || e.ctrlKey || e.metaKey) return;
      const target = e.target as HTMLElement | null;
      if (target && (target.isContentEditable || /^(INPUT|TEXTAREA|SELECT)$/.test(target.tagName)))
        return;
      const current = DISTRICT_ORDER.indexOf(cityState.active);
      if (/^[1-7]$/.test(e.key)) jumpTo(Number(e.key) - 1);
      else if (e.key === "ArrowRight" || e.key.toLowerCase() === "d") jumpTo(current + 1);
      else if (e.key === "ArrowLeft" || e.key.toLowerCase() === "a") jumpTo(current - 1);
      else if (e.key === "Escape" && mode === "city") togglePanels();
      else return;
      e.preventDefault();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [mode, jumpTo, togglePanels]);

  // Tabbing into a panel that is not on screen flies there first.
  useEffect(() => {
    if (mode !== "city") return;
    const onFocus = (e: FocusEvent) => {
      const section = (e.target as HTMLElement).closest<HTMLElement>("[data-district]");
      if (!section || section.dataset.visible === "true") return;
      jumpTo(DISTRICT_ORDER.indexOf(section.id as DistrictId));
    };
    document.addEventListener("focusin", onFocus);
    return () => document.removeEventListener("focusin", onFocus);
  }, [mode, jumpTo]);

  // Route links and other in-page anchors use the same flight.
  useEffect(() => {
    if (mode !== "city") return;
    const onClick = (e: MouseEvent) => {
      const link = (e.target as HTMLElement).closest<HTMLAnchorElement>("a[data-jump]");
      if (!link) return;
      e.preventDefault();
      jumpTo(DISTRICT_ORDER.indexOf(link.dataset.jump as DistrictId));
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, [mode, jumpTo]);

  const onSelect = useCallback((id: LandmarkId) => jumpTo(DISTRICT_ORDER.indexOf(id)), [jumpTo]);
  const onHoverSystem = useCallback((index: number, x: number, y: number) => {
    cityState.hoveredFloor = index;
    setFloor((prev) =>
      prev.index === index && Math.abs(prev.x - x) < 4 && Math.abs(prev.y - y) < 4
        ? prev
        : { index, x, y },
    );
  }, []);
  const onReady = useCallback(() => setReady(true), []);

  const systems = content.server.systems;
  const district = content.districts[active];

  return (
    <>
      <div className="stage" aria-hidden={mode !== "city" ? true : undefined}>
        {mode === "city" ? (
          <CityCanvas
            detail={detail}
            labels={content.signs}
            tables={content.server.foundation.tables}
            blueprint={content.construction.blueprint}
            ledger={content.bank.ledger}
            systems={systems.length}
            ariaLabel={content.ui.sceneLabel}
            onSelect={onSelect}
            onHoverSystem={onHoverSystem}
            onReady={onReady}
          />
        ) : (
          // eslint-disable-next-line @next/next/no-img-element
          <img className="stage-still" src={`/city/night-city-${locale}.jpg`} alt="" />
        )}
      </div>

      {mode !== "static" && <Loader content={content} done={ready || mode !== "city"} />}

      <div className="hud" data-hud>
        <StatusBar
          content={content}
          panelsOff={panelsOff}
          onTogglePanels={() => togglePanels()}
          showToggle={mode === "city"}
        />
        {mode === "city" && (
          <>
            <Minimap content={content} active={active} onJump={jumpTo} />
            <ZoneToast
              zone={underground ? content.ui.underground : district.zone}
              sub={underground ? "" : district.sub}
              hidden={!ready || (active === "intro" && !underground)}
            />
            <p className="hud-controls">{content.ui.controls}</p>
            {floor.index >= 0 && (
              <div
                className="floor-tip"
                style={{ left: floor.x + 16, top: floor.y + 12 }}
                role="status"
              >
                <span>
                  {format(content.ui.floor, {
                    from: floor.index * FLOORS_PER_SYSTEM + 1,
                    to: (floor.index + 1) * FLOORS_PER_SYSTEM,
                  })}
                </span>
                <strong>{systems[floor.index]}</strong>
              </div>
            )}
          </>
        )}
      </div>

      <main id="main-content" className="districts" aria-label={content.ui.districtNav}>
        {children}
      </main>
    </>
  );
}
