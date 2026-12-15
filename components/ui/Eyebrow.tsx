import { cn } from "@/lib/utils";

export function Eyebrow({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p
      className={cn(
        "font-heading text-sm font-medium uppercase tracking-[0.12em] text-accent-strong",
        className
      )}
    >
      {children}
    </p>
  );
}
