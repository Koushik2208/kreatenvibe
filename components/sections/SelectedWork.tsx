import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { ProjectCard } from "@/components/cards/ProjectCard";
import { HOME } from "@/content/home";
import type { IProject } from "@/database";

export function SelectedWork({ projects }: { projects: IProject[] }) {
  if (projects.length === 0) return null;
  return (
    <Section id="work" spacing="lg">
      <Eyebrow className="mb-2">{HOME.work.eyebrow}</Eyebrow>
      <Heading size="h2" className="mb-12 max-w-[20ch]">
        {HOME.work.title}
      </Heading>
      <div className="grid gap-x-10 gap-y-14 md:grid-cols-2">
        {projects.map((p) => (
          <ProjectCard key={String(p._id ?? p.slug)} project={p} />
        ))}
      </div>
    </Section>
  );
}
