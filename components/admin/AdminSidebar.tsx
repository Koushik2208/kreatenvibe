"use client";

import { useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { signOut } from "next-auth/react";
import { List, X } from "@phosphor-icons/react";
import { Logo } from "@/components/ui/Logo";
import { SITE } from "@/config/site";
import { cn } from "@/lib/utils";

type NavItem = { label: string; href: string; external?: boolean };

const NAV: NavItem[] = [
  { label: "Overview", href: "/admin" },
  { label: "Projects", href: "/admin/projects" },
  { label: "Blog posts", href: "/admin/blog" },
  ...(SITE.analyticsUrl ? [{ label: "Analytics", href: SITE.analyticsUrl, external: true }] : []),
];

const itemClass = (active: boolean) =>
  cn(
    "flex items-center gap-2.5 rounded-[9px] border-l-[3px] border-transparent px-3.5 py-2.5 text-sm font-medium text-subtle transition-colors hover:bg-ink-2 hover:text-white",
    active && "border-accent bg-ink-2 text-white"
  );

function SidebarContent({
  email,
  pathname,
  onNavigate,
}: {
  email?: string | null;
  pathname: string;
  onNavigate?: () => void;
}) {
  return (
    <div className="flex h-full flex-col gap-1.5 px-4.5 py-7">
      <div className="px-2.5 pb-6">
        <Logo tone="light" height={24} href="/admin" />
      </div>
      {NAV.map((item) => {
        const active = item.href === "/admin" ? pathname === "/admin" : pathname.startsWith(item.href);
        return item.external ? (
          <a key={item.label} href={item.href} target="_blank" rel="noopener noreferrer" className={itemClass(false)}>
            {item.label}
          </a>
        ) : (
          <Link key={item.label} href={item.href} onClick={onNavigate} className={itemClass(active)}>
            {item.label}
          </Link>
        );
      })}
      <div className="grow" />
      <Link href="/" target="_blank" className="px-3.5 py-2 text-[0.8125rem] text-muted hover:text-white">
        View live site
      </Link>
      {email && (
        <p className="truncate px-3.5 text-xs text-muted" title={email}>
          {email}
        </p>
      )}
      <button
        type="button"
        onClick={() => signOut({ callbackUrl: "/" })}
        className="px-3.5 py-2 text-left text-[0.8125rem] text-muted hover:text-white"
      >
        Sign out
      </button>
    </div>
  );
}

export default function AdminSidebar({ email }: { email?: string | null }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <>
      <div className="flex shrink-0 items-center justify-between bg-ink px-5 py-3.5 md:hidden">
        <Logo tone="light" height={22} href="/admin" />
        <button type="button" aria-label="Open menu" onClick={() => setOpen(true)} className="text-white">
          <List size={24} />
        </button>
      </div>

      <aside className="hidden h-full w-60 shrink-0 overflow-y-auto bg-ink md:block">
        <SidebarContent email={email} pathname={pathname} />
      </aside>

      {open && (
        <div className="fixed inset-0 z-50 md:hidden">
          <div className="absolute inset-0 bg-black/40" onClick={() => setOpen(false)} />
          <div className="absolute inset-y-0 left-0 w-64 bg-ink shadow-2xl">
            <button
              type="button"
              aria-label="Close menu"
              onClick={() => setOpen(false)}
              className="absolute right-4 top-5 text-white"
            >
              <X size={20} />
            </button>
            <SidebarContent email={email} pathname={pathname} onNavigate={() => setOpen(false)} />
          </div>
        </div>
      )}
    </>
  );
}
