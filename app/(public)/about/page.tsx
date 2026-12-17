import type { Metadata } from "next";
import { AboutIntro } from "@/components/sections/AboutIntro";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { FeatureGrid } from "@/components/ui/FeatureGrid";
import { ABOUT } from "@/content/about";

export const metadata: Metadata = {
  title: "About",
  description: ABOUT.hero.lead,
  alternates: { canonical: "/about" },
  openGraph: {
    title: "About",
    description: ABOUT.hero.lead,
    url: "/about",
    type: "website",
    images: [{ url: ABOUT.story.ogImage, width: 1200, height: 630, alt: ABOUT.story.portraitAlt }],
  },
  twitter: {
    card: "summary_large_image",
    title: "About",
    description: ABOUT.hero.lead,
    images: [ABOUT.story.ogImage],
  },
};

export default function AboutPage() {
  const { hero, story, values } = ABOUT;
  return (
    <>
      <AboutIntro hero={hero} story={story} />

      <Section tone="muted" spacing="lg">
        <Eyebrow className="mb-10">{values.eyebrow}</Eyebrow>
        <FeatureGrid items={values.items} columns={3} />
      </Section>
    </>
  );
}
