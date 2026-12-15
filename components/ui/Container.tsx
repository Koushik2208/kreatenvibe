import { cn } from "@/lib/utils";

const SIZES = {
  wide: "max-w-wide",
  default: "max-w-default",
  narrow: "max-w-narrow",
  prose: "max-w-prose",
} as const;

export type ContainerSize = keyof typeof SIZES;

export function Container({
  size = "wide",
  as: Tag = "div",
  className,
  children,
}: {
  size?: ContainerSize;
  as?: "div" | "header" | "footer" | "nav";
  className?: string;
  children: React.ReactNode;
}) {
  return (
    <Tag className={cn("mx-auto w-full px-6 sm:px-10", SIZES[size], className)}>
      {children}
    </Tag>
  );
}
