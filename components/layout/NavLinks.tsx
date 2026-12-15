"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS } from "@/config/site";

/** A link is active on its own path and any nested path (/work → /work/mylaru-infra). */
function isActive(pathname: string, href: string) {
  if (href.includes("#")) return false;
  return pathname === href || pathname.startsWith(`${href}/`);
}

export function NavLinks({
  className,
  linkClassName = "",
  onNavigate,
}: {
  className?: string;
  linkClassName?: string;
  onNavigate?: () => void;
}) {
  const pathname = usePathname();
  return (
    <>
      {NAV_LINKS.map((l) => {
        const active = isActive(pathname, l.href);
        return (
          <Link
            key={l.label}
            href={l.href}
            onClick={onNavigate}
            aria-current={active ? "page" : undefined}
            className={`${className ?? ""} ${linkClassName} relative transition-colors hover:text-accent ${
              active
                ? "font-semibold text-ink after:absolute after:inset-x-0 after:-bottom-1.5 after:h-0.5 after:rounded-full after:bg-accent"
                : ""
            }`}
          >
            {l.label}
          </Link>
        );
      })}
    </>
  );
}
