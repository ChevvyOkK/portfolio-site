/** Static stand-in for the 3D sculpture: reduced motion, no WebGL, or before hydration. */
const NODES = [
  { x: 32, y: 62, label: "RAGE MP" },
  { x: 210, y: 20, label: "RabbitMQ" },
  { x: 388, y: 62, label: "Discord / Ops" },
  { x: 140, y: 164, label: "MariaDB" },
];

export function PipelineDiagram({ label, className }: { label: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 520 226"
      role="img"
      aria-label={label}
      className={className}
      fill="none"
      strokeWidth="1.5"
    >
      <path
        d="M92 84 L210 42 M288 42 L388 84 M82 108 L140 164 M260 186 L388 108"
        stroke="#9ca3af"
        strokeDasharray="4 4"
      />
      {NODES.map((n, idx) => (
        <g key={n.label}>
          <rect
            x={n.x}
            y={n.y}
            width="108"
            height="44"
            fill={idx === 0 || idx === 3 ? "#111317" : "#e8e2d5"}
            stroke={idx === 1 ? "#e84828" : "#111317"}
          />
          <text
            x={n.x + 54}
            y={n.y + 26}
            textAnchor="middle"
            fill={idx === 0 || idx === 3 ? "#f3efe6" : "#111317"}
            fontSize="11.5"
            fontFamily="var(--font-mono)"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
