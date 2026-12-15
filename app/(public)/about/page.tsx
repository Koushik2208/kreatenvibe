import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { ABOUT } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT.hero.lead,
  alternates: { canonical: "/about" },
};

export default function AboutPage() {
  const { hero, story, values } = ABOUT;
  return (
    <>
      <PageHero {...hero} />

      <Section spacing="none" className="pt-10 pb-22">
        <div className="grid items-center gap-14 md:grid-cols-2">
          <MediaFrame
            media={story.portrait ? { url: story.portrait } : null}
            alt={story.portraitAlt}
            ratio="4/3"
            placeholder="Your photo"
          />
          <div>
            <Heading size="h2" className="mb-4.5 !text-[clamp(1.5rem,3vw,2.125rem)]">
              {story.title}
            </Heading>
            <div className="space-y-4 text-base leading-[1.65] text-body">
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </Section>

      <Section tone="muted" spacing="lg">
        <Eyebrow className="mb-10">{values.eyebrow}</Eyebrow>
        <FeatureGrid items={values.items} columns={3} />
      </Section>
    </>
  );
}
