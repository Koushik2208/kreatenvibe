import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { RichText } from "@/components/ui/RichText";
import { TextLink } from "@/components/ui/TextLink";
import type { IProject } from "@/database";

export const projectMeta = (p: Pick<IProject, "industry" | "location">) =>
  [p.industry, p.location].filter(Boolean).join(", ");

export function ProjectCard({ project }: { project: IProject }) {
  const href = `/work/${project.slug}`;
  return (
    <article>
      <Link href={href} aria-label={project.title}>
        <MediaFrame
          media={project.media?.[0]}
          alt={`${project.title} screenshot`}
          ratio="4/3"
          rounded="rounded-card"
          placeholder={`${project.title} screenshot`}
          className="mb-5.5"
        />
      </Link>
      <h3 className="font-heading text-[1.375rem] font-bold">{project.title}</h3>
      <p className="mb-3 mt-1.5 text-sm font-semibold text-accent">{projectMeta(project)}</p>
      <p className="text-[0.9375rem] leading-[1.6] text-muted">{project.summary}</p>
      {project.metric && (
        <p className="mt-3.5 font-heading text-[0.9375rem] font-bold">
          <RichText text={project.metric} />
        </p>
      )}
      <TextLink href={href} className="mt-3.5">
        View case study
      </TextLink>
    </article>
  );
}
