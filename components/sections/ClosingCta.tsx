import { Section } from "@/components/ui/Section";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { HOME } from "@/content/home";
import { mailto } from "@/config/site";

export function ClosingCta() {
  return (
    <Section id="contact" tone="dark" spacing="lg" className="py-24">
      <div className="text-center">
        <Heading
          size="display"
          className="mx-auto max-w-[16ch] !text-[clamp(2.125rem,5vw,3.75rem)] !leading-[1.05] !tracking-[-0.03em] text-white"
        >
          {HOME.closing.title}
        </Heading>
        <Button href={mailto()} size="lg" className="mt-9">
          {HOME.closing.cta}
        </Button>
      </div>
    </Section>
  );
}
