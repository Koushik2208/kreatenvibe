import { cn } from "@/lib/utils";

export function Lead({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  return (
    <p className={cn("text-lead max-w-[52ch] text-body", className)}>{children}</p>
  );
}
