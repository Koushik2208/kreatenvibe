import { cn } from "@/lib/utils";

const TONES = {
  published: "bg-success-bg text-success",
  live: "bg-success-bg text-success",
  draft: "bg-warning-bg text-warning",
} as const;

const LABELS = { published: "Published", live: "Live", draft: "Draft" } as const;

export function StatusBadge({
  status,
  label,
}: {
  status: keyof typeof TONES;
  label?: string;
}) {
  return (
    <span
      className={cn(
        "inline-block rounded-full px-[9px] py-1 text-[11px] font-semibold",
        TONES[status]
      )}
    >
      {label ?? LABELS[status]}
    </span>
  );
}
