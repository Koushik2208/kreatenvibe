import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "bg-accent text-white hover:opacity-90",
  secondary: "bg-surface-2 text-[#3f3f46] hover:bg-[#e4e4e7]",
  ink: "bg-ink text-white hover:opacity-90",
} as const;

export const adminButtonClasses = (
  variant: keyof typeof VARIANTS = "primary",
  className?: string
) =>
  cn(
    "inline-flex items-center justify-center gap-2 rounded-field px-4.5 py-2.5 text-sm font-semibold transition disabled:opacity-50",
    VARIANTS[variant],
    className
  );
