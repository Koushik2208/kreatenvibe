import Link from "next/link";
import { Container } from "@/components/ui/Container";
import { Logo } from "@/components/ui/Logo";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { FOOTER_LINKS, LEGAL_LINKS, SITE } from "@/config/site";

export function SiteFooter() {
  return (
    <footer className="bg-ink text-white">
      <Container className="border-t border-line-dark py-9 pb-14">
        <div className="flex flex-wrap items-center justify-between gap-5">
          <Logo tone="light" height={26} />
          <nav className="flex flex-wrap gap-7 text-sm text-subtle">
            {FOOTER_LINKS.map((l) => (
              <Link key={l.label} href={l.href} className="transition-colors hover:text-accent">
                {l.label}
              </Link>
            ))}
          </nav>
          <div className="flex flex-wrap items-center gap-5">
            <SocialLinks />
            <p className="text-[0.8125rem] text-muted">
              © {new Date().getFullYear()} {SITE.name}
            </p>
          </div>
        </div>
        <div className="mt-6 flex gap-5 text-xs text-muted">
          {LEGAL_LINKS.map((l) => (
            <Link key={l.label} href={l.href} className="hover:text-white">
              {l.label}
            </Link>
          ))}
        </div>
      </Container>
    </footer>
  );
}
