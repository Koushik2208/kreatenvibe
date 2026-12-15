import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Lead } from "@/components/ui/Lead";
import { RichText } from "@/components/ui/RichText";
import { TextLink } from "@/components/ui/TextLink";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { Paragraphs } from "@/components/ui/Paragraphs";
import { TestimonialBlock } from "@/components/sections/TestimonialBlock";
import type { IProject } from "@/database";

function StoryHeading({ children }: { children: React.ReactNode }) {
  return (
    <Heading size="h2" className="mb-3.5 !text-[clamp(1.5rem,3vw,2rem)]">
      {children}
    </Heading>
  );
}

/** One template for every project; sections render only when the data exists. */
export function CaseStudy({ project }: { project: IProject }) {
  const media = project.media ?? [];
  const [cover, ...rest] = media;
  const quote = project.testimonial;
  const hasQuote = !!(quote?.quote && quote?.author);

  return (
    <>
      <Section size="default" spacing="none" className="pt-[4.5rem] pb-14">
        <TextLink href="/#work" tone="back">
          Back to work
        </TextLink>
        <Eyebrow className="mb-5 mt-7">Case study, {project.title}</Eyebrow>
        <Heading as="h1" size="h1-sm" className="max-w-[17ch]">
          <RichText text={project.headline} />
        </Heading>
        <Lead className="mt-6">{project.intro}</Lead>
      </Section>

      {!!project.highlights?.length && (
        <Section size="default" spacing="none" className="pb-14">
          <FeatureGrid items={project.highlights} columns={3} boxed />
        </Section>
      )}

      {cover && (
        <Section size="default" spacing="none" className="pb-6">
          <MediaFrame media={cover} alt={`${project.title} overview`} ratio="16/9" priority />
        </Section>
      )}

      {hasQuote && quote && (
        <div className="mt-10">
          <TestimonialBlock testimonial={quote} variant="case-study" />
        </div>
      )}

      <Section size="narrow" spacing="none" className="pt-16 pb-10">
        <StoryHeading>The challenge</StoryHeading>
        <div className="mb-10 space-y-4">
          <Paragraphs text={project.challenge} />
        </div>

        <StoryHeading>What we built</StoryHeading>
        <div className="space-y-4">
          <Paragraphs text={project.solution} />
        </div>
        {!!project.solutionPoints?.length && (
          <ul className="mt-4 list-disc space-y-1 pl-5.5 text-base leading-[1.8] text-body">
            {project.solutionPoints.map((point) => (
              <li key={point}>{point}</li>
            ))}
          </ul>
        )}
        {rest.length > 0 && (
          <div className="mb-10 mt-6 space-y-4">
            {rest.map((m, i) => (
              <MediaFrame
                key={m.fileId || m.url}
                media={m}
                alt={`${project.title} screen ${i + 2}`}
                ratio="16/9"
                rounded="rounded-card"
              />
            ))}
          </div>
        )}
        {rest.length === 0 && <div className="mb-10" />}

        <StoryHeading>The result</StoryHeading>
        <div className="space-y-4">
          <Paragraphs text={project.result} />
        </div>
        {project.liveUrl && (
          <TextLink href={project.liveUrl} external className="mt-8">
            See it live
          </TextLink>
        )}
      </Section>
    </>
  );
}
