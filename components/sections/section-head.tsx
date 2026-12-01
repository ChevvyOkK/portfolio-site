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
    <div className="mb-10 max-w-2xl">
      <p className="text-teal font-mono text-xs tracking-wider uppercase">{kicker}</p>
      <h2
        id={id}
        className="font-display mt-3 text-3xl font-bold tracking-tight text-balance sm:text-4xl"
      >
        {title}
      </h2>
      {lead && <p className="text-muted mt-4 text-base text-pretty sm:text-lg">{lead}</p>}
    </div>
  );
}
