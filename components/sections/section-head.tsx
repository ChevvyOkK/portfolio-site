export function SectionHead({
  id,
  kicker,
  title,
  lead,
}: {
  id: string;
  kicker: string;
  title: string;
  lead?: string;
}) {
  return (
    <div className="border-ink/15 mb-10 border-t pt-6">
      <p className="text-accent font-mono text-xs font-semibold tracking-wider uppercase">
        {kicker}
      </p>
      <h2
        id={id}
        className="font-display text-ink mt-2.5 max-w-2xl text-3xl font-bold tracking-tight text-balance sm:text-5xl"
      >
        {title}
      </h2>
      {lead && <p className="text-muted mt-4 max-w-2xl text-base text-pretty sm:text-lg">{lead}</p>}
    </div>
  );
}
