import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { buttonClasses } from "@/components/ui/Button";
import Link from "next/link";
import { PRIMARY_CTA } from "@/config/site";
import { MobileNav } from "./MobileNav";
import { NavLinks } from "./NavLinks";

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 border-b border-line/70 bg-white/75 backdrop-blur-md supports-[backdrop-filter]:bg-white/60">
      <Container className="relative flex items-center justify-between gap-5 py-4">
        <Logo />
        <nav className="hidden items-center gap-8 text-[0.9375rem] font-medium text-[#555] md:flex">
          <NavLinks />
          <Link href={PRIMARY_CTA.href} className={buttonClasses({ size: "sm" })}>
            {PRIMARY_CTA.label}
          </Link>
        </nav>
        <MobileNav />
      </Container>
    </header>
  );
}
