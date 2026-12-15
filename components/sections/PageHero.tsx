import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { RichText } from "@/components/ui/RichText";
import { Button } from "@/components/ui/Button";
import type { ContainerSize } from "@/components/ui/Container";

type Action = { label: string; href: string };

export function PageHero({
  eyebrow,
  title,
  lead,
  primary,
  secondary,
  headingSize = "h1",
  titleMaxCh = 18,
  size = "wide",
}: {
  eyebrow: string;
  title: string;
  lead?: string;
  primary?: Action;
  secondary?: Action;
  headingSize?: "display" | "h1";
  titleMaxCh?: number;
  size?: ContainerSize;
}) {
  return (
    <Section spacing="hero" size={size}>
      <Eyebrow className="mb-7">{eyebrow}</Eyebrow>
      <Heading as="h1" size={headingSize}>
        <span className="block" style={{ maxWidth: `${titleMaxCh}ch` }}>
          {title}
        </span>
      </Heading>
      {lead && (
        <Lead className="mt-7">
          <RichText text={lead} variant="strong" />
        </Lead>
      )}
      {(primary || secondary) && (
        <div className="mt-10 flex flex-wrap gap-3.5">
          {primary && <Button href={primary.href}>{primary.label}</Button>}
          {secondary && (
            <Button href={secondary.href} variant="ghost">
              {secondary.label}
            </Button>
          )}
        </div>
      )}
    </Section>
  );
}
