"use client";

import { PerformanceMonitor } from "@react-three/drei";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Bloom, EffectComposer, ToneMapping, Vignette } from "@react-three/postprocessing";
import { ToneMappingMode } from "postprocessing";
import { useEffect, useRef, useState } from "react";
import { ACESFilmicToneMapping, PerspectiveCamera, Vector3 } from "three";
import {
  AmbientTraffic,
  Buildings,
  Ground,
  Sky,
  Stars,
  StreetLights,
  type Detail,
} from "@/components/city/city-base";
import { DepotTraffic } from "@/components/city/depot-traffic";
import type { SignLabels } from "@/components/city/kit";
import { Depot, Foundations, ServerTower } from "@/components/city/landmarks-core";
import { Antenna, BankVault, ConstructionSite, NameSign } from "@/components/city/landmarks-outer";
import { loadSignFonts } from "@/components/city/signs";
import { sampleCamera, type HeroPose } from "@/lib/city/camera-path";
import type { LandmarkId } from "@/lib/city/layout";
import { cityState } from "@/lib/city/store";
import { pointAt, setHeroDemand, stepDepot } from "@/lib/city/traffic";

export type CityCanvasProps = {
  detail: Detail;
  labels: SignLabels;
  tables: string[];
  blueprint: string[];
  ledger: string;
  systems: number;
  ariaLabel: string;
  onSelect: (id: LandmarkId) => void;
  onHoverSystem: (index: number, x: number, y: number) => void;
  onReady: () => void;
};

const pos = new Vector3();
const target = new Vector3();
const look = new Vector3();

/** Scroll-driven camera; also ticks the depot simulation so both share one clock. */
function CameraRig({ onReady, ready }: { onReady: () => void; ready: boolean }) {
  const camera = useThree((s) => s.camera) as PerspectiveCamera;
  const size = useThree((s) => s.size);
  const smoothed = useRef(cityState.progress);
  const heading = useRef(0);
  const frames = useRef(0);
  const view = useRef({ w: 0, h: 0, x: 0, y: 0 });
  const hero = useRef<HeroPose>({ x: 0, z: 0, heading: 0 });

  useFrame(({ pointer }, delta) => {
    const dt = Math.min(delta, 0.1);
    smoothed.current += (cityState.progress - smoothed.current) * (1 - Math.exp(-dt * 5));
    if (Math.abs(cityState.progress - smoothed.current) < 1e-4)
      smoothed.current = cityState.progress;
    const p = smoothed.current;

    const depot = cityState.depot;
    setHeroDemand(depot, p);
    stepDepot(depot, dt);
    const tracked = depot.vehicles.find((v) => v.hero);
    let heroPose: HeroPose | null = null;
    if (tracked) {
      const at = pointAt(tracked.path, tracked.s);
      let diff = at.heading - heading.current;
      diff = Math.atan2(Math.sin(diff), Math.cos(diff));
      heading.current += diff * (1 - Math.exp(-dt * 4));
      hero.current.x = at.x;
      hero.current.z = at.z;
      hero.current.heading = heading.current;
      heroPose = hero.current;
    } else {
      heading.current = 0;
    }

    sampleCamera(p, heroPose, pos, target);
    look.copy(target);
    look.x += pointer.x * 3;
    look.y += pointer.y * 2;
    camera.position.copy(pos);
    camera.lookAt(look);

    const { x, y } = cityState.shift;
    const v = view.current;
    if (v.w !== size.width || v.h !== size.height || v.x !== x || v.y !== y) {
      view.current = { w: size.width, h: size.height, x, y };
      camera.setViewOffset(size.width, size.height, -x, y, size.width, size.height);
      camera.updateProjectionMatrix();
    }

    cityState.camera.x = pos.x;
    cityState.camera.y = pos.y;
    cityState.camera.z = pos.z;
    cityState.camera.yaw = Math.atan2(target.x - pos.x, target.z - pos.z);

    if (ready && frames.current >= 0) {
      frames.current += 1;
      if (frames.current === 4) {
        frames.current = -1;
        onReady();
      }
    }
  });
  return null;
}

/** Pauses rendering while the tab is hidden; exposes draw-call stats for checks. */
function Housekeeping() {
  const gl = useThree((s) => s.gl);
  const setFrameloop = useThree((s) => s.setFrameloop);
  useEffect(() => {
    gl.info.autoReset = false;
    const onVisibility = () => setFrameloop(document.hidden ? "never" : "always");
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, [gl, setFrameloop]);
  useFrame(() => {
    (window as unknown as { __city?: object }).__city = {
      calls: gl.info.render.calls,
      triangles: gl.info.render.triangles,
    };
    gl.info.reset();
  }, -1);
  return null;
}

export default function CityCanvas(props: CityCanvasProps) {
  const { detail, labels } = props;
  const [fontsReady, setFontsReady] = useState(false);
  const [dpr, setDpr] = useState(detail === "full" ? 1.5 : 1);
  const [effects, setEffects] = useState(detail === "full");

  useEffect(() => {
    let alive = true;
    loadSignFonts().then(() => alive && setFontsReady(true));
    return () => {
      alive = false;
    };
  }, []);

  return (
    <Canvas
      aria-label={props.ariaLabel}
      role="img"
      dpr={dpr}
      gl={{
        antialias: !effects,
        powerPreference: "high-performance",
        toneMapping: ACESFilmicToneMapping,
      }}
      camera={{ fov: detail === "full" ? 45 : 55, near: 0.5, far: 2600, position: [170, 150, 290] }}
      style={{ position: "absolute", inset: 0 }}
    >
      <color attach="background" args={["#05070b"]} />
      <fogExp2 attach="fog" args={["#0c1119", detail === "full" ? 0.0024 : 0.003]} />
      <hemisphereLight args={["#6a7d96", "#4a2c14", 2.2]} />
      <directionalLight position={[-120, 200, 80]} intensity={0.7} color="#a9bcd6" />
      <PerformanceMonitor
        onIncline={() => detail === "full" && setDpr(1.5)}
        onDecline={() => setDpr(1)}
        onFallback={() => setEffects(false)}
        flipflops={3}
      />
      <CameraRig onReady={props.onReady} ready={fontsReady} />
      <Housekeeping />
      <Sky />
      <Stars count={detail === "full" ? 1400 : 600} />
      <Ground />
      <Buildings detail={detail} />
      <StreetLights detail={detail} />
      <AmbientTraffic detail={detail} />
      {fontsReady && (
        <>
          <DepotTraffic tag={labels.heroTag} />
          <ServerTower
            labels={labels}
            onSelect={props.onSelect}
            systems={props.systems}
            onHoverSystem={props.onHoverSystem}
          />
          <Foundations labels={labels} tables={props.tables} />
          <Depot labels={labels} onSelect={props.onSelect} />
          <Antenna labels={labels} onSelect={props.onSelect} />
          <BankVault labels={labels} onSelect={props.onSelect} ledger={props.ledger} />
          <ConstructionSite labels={labels} onSelect={props.onSelect} blueprint={props.blueprint} />
          <NameSign labels={labels} />
        </>
      )}
      {effects && (
        <EffectComposer multisampling={0} enableNormalPass={false}>
          <Bloom
            mipmapBlur
            intensity={0.85}
            luminanceThreshold={0.85}
            luminanceSmoothing={0.2}
            radius={0.72}
          />
          <Vignette darkness={0.6} offset={0.28} />
          <ToneMapping mode={ToneMappingMode.ACES_FILMIC} />
        </EffectComposer>
      )}
    </Canvas>
  );
}
