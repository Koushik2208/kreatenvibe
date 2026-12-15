import { cn } from "@/lib/utils";

const SIZES = {
  display: "text-display font-bold",
  h1: "text-h1 font-bold",
  "h1-sm": "text-h1-sm font-bold",
  h2: "text-h2 font-bold",
  h3: "text-h3 font-bold",
} as const;

export function Heading({
  as: Tag = "h2",
  size = "h2",
  className,
  children,
}: {
  as?: "h1" | "h2" | "h3";
  size?: keyof typeof SIZES;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={cn("font-heading text-foreground", SIZES[size], className)}>
      {children}
    </Tag>
  );
}
