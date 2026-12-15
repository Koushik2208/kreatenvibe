import Link from "next/link";
import { cn } from "@/lib/utils";

const TONES = {
  accent: "font-heading text-sm font-bold text-accent hover:opacity-80",
  back: "text-sm font-medium text-subtle hover:text-ink",
} as const;

export function TextLink({
  href,
  tone = "accent",
  external,
  className,
  children,
}: {
  href: string;
  tone?: keyof typeof TONES;
  external?: boolean;
  className?: string;
  children: React.ReactNode;
}) {
  const cls = cn("inline-block transition-colors", TONES[tone], className);
  if (external) {
    return (
      <a href={href} target="_blank" rel="noopener noreferrer" className={cls}>
        {children}
      </a>
    );
  }
  return (
    <Link href={href} className={cls}>
      {children}
    </Link>
  );
}
