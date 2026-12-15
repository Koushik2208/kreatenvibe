import { Fragment } from "react";

/**
 * Inline emphasis syntax used across content + the database:
 *   *text*  → accent-colored  (variant "accent", for headline metrics)
 *   *text*  → bold ink        (variant "strong", for lead paragraphs)
 */
export function RichText({
  text,
  variant = "accent",
}: {
  text: string;
  variant?: "accent" | "strong";
}) {
  const parts = text.split(/\*([^*]+)\*/g);
  return (
    <>
      {parts.map((part, i) =>
        i % 2 === 1 ? (
          <span
            key={i}
            className={
              variant === "accent" ? "text-accent" : "font-semibold text-foreground"
            }
          >
            {part}
          </span>
        ) : (
          <Fragment key={i}>{part}</Fragment>
        )
      )}
    </>
  );
}

/** Strips *emphasis* markers for plain-text contexts (metadata, alt text). */
export const stripEmphasis = (text: string) => text.replace(/\*([^*]+)\*/g, "$1");
