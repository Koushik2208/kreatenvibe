import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { getPublishedProjects } from "@/lib/actions/project.action";
import { WORK } from "@/content/work";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Work",
  description: WORK.hero.lead,
  alternates: { canonical: "/work" },
};

export default async function WorkPage() {
  const projects = await getPublishedProjects();
  return (
    <>
      <PageHero {...WORK.hero} titleMaxCh={17} />
      <Section spacing="none" className="pt-6 pb-24">
        {projects.length === 0 ? (
          <p className="text-muted">{WORK.empty}</p>
        ) : (
          <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
            {projects.map((p) => (
              <ProjectCard key={String(p._id ?? p.slug)} project={p} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
