import { cn } from "@/lib/utils";

export function Panel({
  title,
  className,
  children,
}: {
  title?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section className={cn("rounded-card border border-line bg-white p-6", className)}>
      {title && <h2 className="mb-4 font-heading text-[1.0625rem] font-bold">{title}</h2>}
      {children}
    </section>
  );
}
