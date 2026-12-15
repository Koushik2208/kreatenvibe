import { cn } from "@/lib/utils";

export type FeatureItem = { title: string; body: string };

const COLS = {
  2: "md:grid-cols-2",
  3: "md:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
} as const;

/**
 * Title + body grid. Used for home benefits (4), process (3, numbered),
 * about values (3) and case-study highlights (3, boxed).
 */
export function FeatureGrid({
  items,
  columns = 3,
  numbered,
  boxed,
  className,
}: {
  items: readonly FeatureItem[];
  columns?: keyof typeof COLS;
  numbered?: boolean;
  boxed?: boolean;
  className?: string;
}) {
  return (
    <div className={cn("grid gap-10", boxed && "gap-6", COLS[columns], className)}>
      {items.map((item, i) => (
        <div
          key={item.title}
          className={cn(boxed && "rounded-card bg-surface p-7")}
        >
          {numbered && (
            <div className="mb-4 font-heading text-[0.9375rem] font-bold text-accent">
              {String(i + 1).padStart(2, "0")}
            </div>
          )}
          <h3
            className={cn(
              "font-heading font-bold text-foreground",
              numbered ? "text-[1.3125rem]" : boxed ? "text-[1.0625rem]" : "text-h3"
            )}
          >
            {item.title}
          </h3>
          <p
            className={cn(
              "mt-2.5 leading-[1.55] text-muted",
              boxed ? "mt-1.5 text-sm" : "text-[0.9375rem]"
            )}
          >
            {item.body}
          </p>
        </div>
      ))}
    </div>
  );
}
