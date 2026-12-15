"use client";

import Link from "next/link";
import { useState } from "react";
import { NAV_LINKS, PRIMARY_CTA } from "@/config/site";
import { buttonClasses } from "@/components/ui/Button";

export function MobileNav() {
  const [open, setOpen] = useState(false);
  const close = () => setOpen(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        aria-label="Toggle menu"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="flex h-9 w-9 flex-col items-center justify-center gap-1.5"
      >
        <span className={`h-0.5 w-6 bg-ink transition ${open ? "translate-y-2 rotate-45" : ""}`} />
        <span className={`h-0.5 w-6 bg-ink transition ${open ? "opacity-0" : ""}`} />
        <span className={`h-0.5 w-6 bg-ink transition ${open ? "-translate-y-2 -rotate-45" : ""}`} />
      </button>
      {open && (
        <div className="absolute inset-x-0 top-full z-40 border-y border-line bg-white px-6 py-6 shadow-sm">
          <nav className="flex flex-col gap-5 text-lg font-medium">
            {NAV_LINKS.map((l) => (
              <Link key={l.label} href={l.href} onClick={close}>
                {l.label}
              </Link>
            ))}
            <Link
              href={PRIMARY_CTA.href}
              onClick={close}
              className={buttonClasses({ className: "mt-2" })}
            >
              {PRIMARY_CTA.label}
            </Link>
          </nav>
        </div>
      )}
    </div>
  );
}
