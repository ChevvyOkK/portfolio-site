"use client";

import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/lib/i18n";

const traces = {
  clean: "/project-media/swarm-clean.csv",
  impaired: "/project-media/swarm-impaired.csv",
} as const;
type Trace = keyof typeof traces;
type Sample = {
  ms: number;
  tick: number;
  predicted: [number, number];
  snapshot: [number, number];
  rtt: number;
  drops: number;
  correction: number;
  tickUs?: number;
};

const copy = {
  en: {
    clean: "Clean connection",
    impaired: "20% loss and 80 ms delay",
    loading: "Loading the recorded trace…",
    error: "The trace could not be loaded. Try again or open its CSV.",
    seek: "Time in trace",
    prediction: "Solid: client prediction",
    snapshot: "Dashed: last received server position",
    metrics: "Recorded metrics",
    tick: "Snapshot tick",
    tickTime: "Server tick processing",
    microseconds: "μs",
    drops: "Conditioner drops",
    correction: "Maximum correction so far",
    time: "Elapsed time",
    seconds: "s",
    ms: "ms",
    units: "units",
    read: "Open CSV",
  },
  ru: {
    clean: "Сеть без помех",
    impaired: "20% потерь и задержка 80 мс",
    loading: "Загружаю запись прогона…",
    error: "Запись не загрузилась. Попробуйте ещё раз или откройте CSV.",
    seek: "Время в записи",
    prediction: "Сплошная линия — прогноз клиента",
    snapshot: "Пунктир — последняя полученная позиция сервера",
    metrics: "Метрики прогона",
    tick: "Тик снимка",
    tickTime: "Обработка тика сервером",
    microseconds: "мкс",
    drops: "Потери в эмуляторе",
    correction: "Максимальная поправка к этому моменту",
    time: "Время от начала",
    seconds: "с",
    ms: "мс",
    units: "ед.",
    read: "Открыть CSV",
  },
};

const series = [
  { field: "predicted", color: "#79e1ff", dash: [] },
  { field: "snapshot", color: "#ffd18b", dash: [8, 6] },
] as const;

function parseTrace(csv: string): Sample[] {
  const [header, ...lines] = csv.trim().split(/\r?\n/);
  const columns =
    "elapsed_ms,tick,predicted_x,predicted_y,snapshot_x,snapshot_y,rtt_ms,conditioned_drops,reconciliations,max_correction";
  const width = header === columns ? 10 : header === `${columns},server_tick_us` ? 11 : 0;
  if (!width || lines.length === 0) {
    throw new Error("Invalid trace header or empty data");
  }
  return lines.map((line) => {
    const values = line.split(",").map(Number);
    if (values.length !== width || values.some((value) => !Number.isFinite(value))) {
      throw new Error("Invalid trace row");
    }
    const [ms, tick, px, py, sx, sy, rtt, drops, , correction] = values;
    return {
      ms,
      tick,
      predicted: [px, py],
      snapshot: [sx, sy],
      rtt,
      drops,
      correction,
      tickUs: values.at(10),
    };
  });
}

export function SwarmTrace({ locale }: { locale: Locale }) {
  const labels = copy[locale];
  const plot = useRef<HTMLCanvasElement>(null);
  const [samples, setSamples] = useState<Sample[]>([]);
  const [index, setIndex] = useState(0);
  const [active, setActive] = useState<Trace>();
  const [loading, setLoading] = useState(false);
  const [failed, setFailed] = useState(false);
  const sample = samples[index];

  async function load(trace: Trace) {
    setLoading(true);
    setFailed(false);
    try {
      const response = await fetch(traces[trace]);
      if (!response.ok) throw new Error("Trace request failed");
      const rows = parseTrace(await response.text());
      setSamples(rows);
      setIndex(rows.length - 1);
      setActive(trace);
    } catch {
      setFailed(true);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const context = plot.current?.getContext("2d");
    if (!context || !sample) return;
    const { width, height } = context.canvas;
    context.clearRect(0, 0, width, height);
    const points = samples.flatMap(({ predicted, snapshot }) => [predicted, snapshot]);
    const xs = points.map(([x]) => x);
    const ys = points.map(([, y]) => y);
    const minX = Math.min(...xs);
    const minY = Math.min(...ys);
    const scale = Math.min(
      (width - 48) / Math.max(1, Math.max(...xs) - minX),
      (height - 48) / Math.max(1, Math.max(...ys) - minY),
    );

    for (const { field, color, dash } of series) {
      context.strokeStyle = color;
      context.fillStyle = color;
      context.lineWidth = 3;
      context.setLineDash([...dash]);
      context.beginPath();
      samples.slice(0, index + 1).forEach(({ [field]: [x, y] }, i) => {
        const plotX = 24 + (x - minX) * scale;
        const plotY = 24 + (y - minY) * scale;
        if (i === 0) context.moveTo(plotX, plotY);
        else context.lineTo(plotX, plotY);
      });
      context.stroke();
      const [x, y] = sample[field];
      context.beginPath();
      context.arc(24 + (x - minX) * scale, 24 + (y - minY) * scale, 5, 0, 2 * Math.PI);
      context.fill();
    }
  }, [samples, sample, index]);

  const number = new Intl.NumberFormat(locale, { maximumFractionDigits: 2 });

  return (
    <div className="case-trace">
      <div className="case-trace-controls">
        {(Object.keys(traces) as Trace[]).map((trace) => (
          <button
            key={trace}
            type="button"
            aria-pressed={active === trace}
            disabled={loading}
            onClick={() => void load(trace)}
          >
            {labels[trace]}
          </button>
        ))}
      </div>
      {(loading || failed) && <p role="status">{loading ? labels.loading : labels.error}</p>}
      {sample && (
        <>
          <div className="case-trace-legend">
            <span>{labels.prediction}</span>
            <span>{labels.snapshot}</span>
          </div>
          <canvas
            ref={plot}
            width={760}
            height={420}
            role="img"
            aria-label={`${labels.prediction}. ${labels.snapshot}.`}
          />
          <label htmlFor="trace-time">{labels.seek}</label>
          <input
            id="trace-time"
            type="range"
            min={0}
            max={samples.length - 1}
            value={index}
            aria-valuetext={`${number.format(sample.ms / 1000)} ${labels.seconds}`}
            onChange={(event) => setIndex(Number(event.currentTarget.value))}
          />
          <dl className="case-trace-metrics" aria-label={labels.metrics}>
            <div>
              <dt>{labels.time}</dt>
              <dd>
                {number.format(sample.ms / 1000)} {labels.seconds}
              </dd>
            </div>
            <div>
              <dt>{labels.tick}</dt>
              <dd>{sample.tick}</dd>
            </div>
            {sample.tickUs !== undefined && (
              <div>
                <dt>{labels.tickTime}</dt>
                <dd>
                  {number.format(sample.tickUs)} {labels.microseconds}
                </dd>
              </div>
            )}
            <div>
              <dt>RTT</dt>
              <dd>
                {number.format(sample.rtt)} {labels.ms}
              </dd>
            </div>
            <div>
              <dt>{labels.drops}</dt>
              <dd>{sample.drops}</dd>
            </div>
            <div>
              <dt>{labels.correction}</dt>
              <dd>
                {number.format(sample.correction)} {labels.units}
              </dd>
            </div>
          </dl>
        </>
      )}
      <ul className="pg-links">
        {(Object.keys(traces) as Trace[]).map((trace) => (
          <li key={trace}>
            <a href={traces[trace]}>
              {labels.read} · {labels[trace]}
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
