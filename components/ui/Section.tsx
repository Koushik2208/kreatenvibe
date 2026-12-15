import { cn } from "@/lib/utils";
import { Container, type ContainerSize } from "./Container";

const TONES = {
  default: "bg-background text-foreground",
  muted: "bg-surface text-foreground",
  dark: "bg-ink text-white",
} as const;

const SPACING = {
  sm: "py-10",
  md: "py-16 sm:py-20",
  lg: "py-20 sm:py-24",
  hero: "pt-16 pb-14 sm:pt-24 sm:pb-18",
  none: "",
} as const;

export function Section({
  tone = "default",
  spacing = "md",
  size = "wide",
  id,
  className,
  children,
}: {
  tone?: keyof typeof TONES;
  spacing?: keyof typeof SPACING;
  size?: ContainerSize;
  id?: string;
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <section id={id} className={cn(TONES[tone], SPACING[spacing], className)}>
      <Container size={size}>{children}</Container>
    </section>
  );
}
