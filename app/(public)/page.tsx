import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { SelectedWork } from "@/components/sections/SelectedWork";
import { TestimonialBlock } from "@/components/sections/TestimonialBlock";
import { LabTeaser } from "@/components/sections/LabTeaser";
import { getPublishedProjects } from "@/lib/actions/project.action";
import { HOME } from "@/content/home";
import { SITE } from "@/config/site";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: { absolute: `${SITE.name} — ${SITE.tagline}` },
  description: SITE.description,
  alternates: { canonical: SITE.url },
};

export default async function HomePage() {
  const projects = await getPublishedProjects({ featured: true });
  const withQuote = projects.find((p) => p.testimonial?.quote && p.testimonial?.author);

  return (
    <>
      <PageHero
        {...HOME.hero}
        headingSize="display"
        titleMaxCh={16}
      />
      <div className="mx-auto w-full max-w-wide px-6 sm:px-10">
        <hr className="border-line" />
      </div>

      <Section spacing="md">
        <Eyebrow className="mb-10">{HOME.why.eyebrow}</Eyebrow>
        <FeatureGrid items={HOME.why.items} columns={4} />
      </Section>

      <Section tone="muted" spacing="lg">
        <Heading size="h2" className="mb-12">
          {HOME.process.title}
        </Heading>
        <FeatureGrid items={HOME.process.items} columns={3} numbered />
      </Section>

      <SelectedWork projects={projects} />

      {withQuote?.testimonial && (
        <TestimonialBlock
          testimonial={withQuote.testimonial}
          eyebrow={HOME.testimonials.eyebrow}
          initial={withQuote.title}
        />
      )}

      <LabTeaser />
    </>
  );
}
