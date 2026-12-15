import Link from "next/link";
import { cn } from "@/lib/utils";

const VARIANTS = {
  primary: "bg-accent text-white hover:opacity-90",
  ghost: "bg-surface-2 text-[#3f3f46] hover:bg-[#e4e4e7] hover:text-ink",
} as const;

const SIZES = {
  sm: "px-5 py-2.5 text-sm",
  md: "px-7 py-3.5 text-base",
  lg: "px-8.5 py-4 text-[1.0625rem]",
} as const;

export type ButtonStyle = {
  variant?: keyof typeof VARIANTS;
  size?: keyof typeof SIZES;
  className?: string;
};

export const buttonClasses = ({ variant = "primary", size = "md", className }: ButtonStyle = {}) =>
  cn(
    "inline-flex items-center justify-center whitespace-nowrap rounded-full font-semibold transition",
    VARIANTS[variant],
    SIZES[size],
    className
  );

type ButtonProps = ButtonStyle & {
  href?: string;
  children: React.ReactNode;
} & Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, "className">;

/** Renders a link when `href` is given (mailto:, external, or internal), else a <button>. */
export function Button({ href, variant, size, className, children, ...rest }: ButtonProps) {
  const cls = buttonClasses({ variant, size, className });
  if (!href) {
    return (
      <button className={cls} {...rest}>
        {children}
      </button>
    );
  }
  if (href.startsWith("mailto:") || href.startsWith("http")) {
    return (
      <a href={href} className={cls}>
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
