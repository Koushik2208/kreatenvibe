import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { HOME } from "@/content/home";

export function LabTeaser() {
  return (
    <Section id="lab" spacing="none" className="pt-10 pb-24">
      <div className="flex flex-wrap items-center justify-between gap-7 rounded-[1.125rem] border border-line p-8 sm:p-14">
        <div className="max-w-[52ch]">
          <Eyebrow className="mb-3.5">{HOME.lab.eyebrow}</Eyebrow>
          <p className="text-[clamp(1.125rem,2vw,1.5rem)] font-medium leading-[1.45]">
            {HOME.lab.body}
          </p>
        </div>
        <Button href={HOME.lab.cta.href} variant="ghost">
          {HOME.lab.cta.label}
        </Button>
      </div>
    </Section>
  );
}
