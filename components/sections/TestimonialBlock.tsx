import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { cn } from "@/lib/utils";

type Testimonial = { quote: string; author: string; role?: string };

/** `home`: left-aligned with avatar initial. `case-study`: centered band. */
export function TestimonialBlock({
  testimonial,
  variant = "home",
  eyebrow,
  initial,
}: {
  testimonial: Testimonial;
  variant?: "home" | "case-study";
  eyebrow?: string;
  /** Text whose first letter is shown in the avatar (defaults to the author). */
  initial?: string;
}) {
  const centered = variant === "case-study";
  return (
    <Section tone="muted" size={centered ? "narrow" : "wide"} spacing={centered ? "lg" : "lg"}>
      <div className={cn(centered && "text-center")}>
        {eyebrow && <Eyebrow className="mb-9">{eyebrow}</Eyebrow>}
        <div className={cn(!centered && "max-w-[780px]")}>
          <blockquote className="font-heading text-quote font-medium text-foreground">
            “{testimonial.quote}”
          </blockquote>
          <div className={cn("mt-7 flex items-center gap-3.5", centered && "mt-6 flex-col gap-0")}>
            {!centered && (
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-surface-2 font-heading text-base font-bold text-accent">
                {(initial ?? testimonial.author).trim().charAt(0).toUpperCase()}
              </div>
            )}
            <div>
              <p className="text-[0.9375rem] font-semibold">{testimonial.author}</p>
              {testimonial.role && (
                <p className="mt-0.5 text-[0.8125rem] text-muted">{testimonial.role}</p>
              )}
            </div>
          </div>
        </div>
      </div>
    </Section>
  );
}
