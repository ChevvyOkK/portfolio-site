/** Static stand-in for the 3D scene: reduced motion, no WebGL, or before the canvas loads. */
const NODES = [
  { x: 40, y: 60, label: "game server" },
  { x: 230, y: 20, label: "RabbitMQ" },
  { x: 420, y: 60, label: "Discord" },
  { x: 130, y: 170, label: "MariaDB" },
];

export function PipelineDiagram({ label, className }: { label: string; className?: string }) {
  return (
    <svg
      viewBox="0 0 520 230"
      role="img"
      aria-label={label}
      className={className}
      fill="none"
      strokeWidth="1.5"
    >
      <path
        d="M100 76 L230 36 M300 36 L420 76 M80 100 L130 170"
        stroke="#4a5560"
        strokeDasharray="5 5"
      />
      {NODES.map((n) => (
        <g key={n.label}>
          <rect x={n.x} y={n.y} width="100" height="46" fill="#10151a" stroke="#ffb224" />
          <text
            x={n.x + 50}
            y={n.y + 28}
            textAnchor="middle"
            fill="#e9e7e0"
            fontSize="12"
            fontFamily="var(--font-mono)"
          >
            {n.label}
          </text>
        </g>
      ))}
    </svg>
  );
}
