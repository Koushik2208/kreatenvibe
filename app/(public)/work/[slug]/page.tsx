import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { CaseStudy } from "@/components/sections/case-study/CaseStudy";
import { stripEmphasis } from "@/components/ui/RichText";
import { getProjectBySlug } from "@/lib/actions/project.action";
import { truncateCleanly } from "@/lib/utils";
import { SITE } from "@/config/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) return { title: "Project not found" };

  const title = `${project.title} case study`;
  const description = truncateCleanly(stripEmphasis(project.intro).replace(/\s+/g, " ").trim(), 155);
  const url = `${SITE.url}/work/${project.slug}`;
  const images = (project.media ?? []).filter((m) => m.type === "image").map((m) => m.url);
  const ogImages = images.length ? images : [`${SITE.url}${SITE.logo.dark}`];

  return {
    title,
    description,
    alternates: { canonical: url },
    openGraph: { title, description, url, type: "article", images: ogImages },
    twitter: { card: "summary_large_image", title, description, images: ogImages },
  };
}

export default async function ProjectPage({ params }: Props) {
  const { slug } = await params;
  const project = await getProjectBySlug(slug);
  if (!project) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: stripEmphasis(project.headline),
    description: project.intro,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    url: `${SITE.url}/work/${project.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <CaseStudy project={project} />
    </>
  );
}
