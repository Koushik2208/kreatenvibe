import { cn } from "@/lib/utils";

/** Renders newline-separated text as paragraphs (used for DB text fields). */
export function Paragraphs({ text, className }: { text: string; className?: string }) {
  return (
    <>
      {text
        .split(/\n+/)
        .map((p) => p.trim())
        .filter(Boolean)
        .map((p, i) => (
          <p key={i} className={cn("text-base leading-[1.7] text-body", className)}>
            {p}
          </p>
        ))}
    </>
  );
}
