import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { buttonClasses } from "@/components/ui/Button";
import { NAV_LINKS, PRIMARY_CTA } from "@/config/site";
import { MobileNav } from "./MobileNav";

export function SiteHeader() {
  return (
    <Container as="header" className="relative flex items-center justify-between gap-5 py-7">
      <Logo />
      <nav className="hidden items-center gap-8 text-[0.9375rem] font-medium text-[#555] md:flex">
        {NAV_LINKS.map((l) => (
          <Link key={l.label} href={l.href} className="transition-colors hover:text-accent">
            {l.label}
          </Link>
        ))}
        <Link href={PRIMARY_CTA.href} className={buttonClasses({ size: "sm" })}>
          {PRIMARY_CTA.label}
        </Link>
      </nav>
      <MobileNav />
    </Container>
  );
}
