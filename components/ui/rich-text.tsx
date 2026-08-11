import { Fragment } from "react";

/**
 * Renders the one piece of markup the project copy needs: `identifiers` in backticks
 * become inline code. Anything else is plain text, so the content files stay readable.
 */
export function RichText({ text }: { text: string }) {
  const parts = text.split(/`([^`]+)`/g);

  return (
    <>
      {parts.map((part, index) =>
        index % 2 === 1 ? (
          <code
            key={index}
            className="rounded bg-surface-hover px-1 py-0.5 font-mono text-[0.9em] text-foreground"
          >
            {part}
          </code>
        ) : (
          <Fragment key={index}>{part}</Fragment>
        ),
      )}
    </>
  );
}
