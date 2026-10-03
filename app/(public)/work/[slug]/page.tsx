import { notFound } from "next/navigation";
import { Metadata } from "next";
import { getProjectBySlug, getProjects } from "@/lib/actions/project.action";
import ProjectDetail from "@/components/sections/ProjectDetail";
import { truncateCleanly } from "@/lib/utils";

export const dynamic = "force-dynamic";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const resolvedParams = await params;
  const result = await getProjectBySlug(resolvedParams.slug);
  const project = result.data;

  if (!result.success || !project) {
    return {
      title: "Project Not Found | KreatenVibe",
      description: "The requested case study could not be found.",
    };
  }

  const images =
    project.media
      ?.filter((m) => m.type === "image")
      .map((m) => m.url) || [];

  const rawDescription = project.challenge || project.whatWeBuilt || `Read about our custom software engineering work on ${project.title}`;
  const cleanDescription = truncateCleanly(rawDescription.replace(/\s+/g, " ").trim(), 155);
  const canonicalUrl = `https://kreatenvibe.com/work/${project.slug}`;

  return {
    title: `${project.title} | KreatenVibe Case Study`,
    description: cleanDescription,
    alternates: {
      canonical: canonicalUrl,
    },
    openGraph: {
      title: `${project.title} | KreatenVibe Case Study`,
      description: cleanDescription,
      url: canonicalUrl,
      type: "article",
      images: images.length > 0 ? images : ["https://kreatenvibe.com/logo/kreatenvibe-logo.png"],
    },
    twitter: {
      card: "summary_large_image",
      title: `${project.title} | KreatenVibe Case Study`,
      description: cleanDescription,
      images: images.length > 0 ? images : ["https://kreatenvibe.com/logo/kreatenvibe-logo.png"],
    },
  };
}

export default async function ProjectPage({ params }: Props) {
  const resolvedParams = await params;
  const result = await getProjectBySlug(resolvedParams.slug);
  const project = result.data;

  if (!result.success || !project) {
    notFound();
  }

  // Fetch adjacent projects for Prev / Next navigation
  let prevProject: { title: string; slug: string; label: string } | null = null;
  let nextProject: { title: string; slug: string; label: string } | null = null;

  try {
    const allProjectsRes = await getProjects({ pageSize: 100 });
    const allProjects = allProjectsRes.data?.projects ?? [];

    if (allProjects.length > 1) {
      const currentIndex = allProjects.findIndex(
        (p) => p.slug === resolvedParams.slug
      );

      if (currentIndex !== -1) {
        const prevIdx =
          (currentIndex - 1 + allProjects.length) % allProjects.length;
        const nextIdx = (currentIndex + 1) % allProjects.length;

        if (prevIdx !== currentIndex) {
          prevProject = {
            title: allProjects[prevIdx].title,
            slug: allProjects[prevIdx].slug,
            label: allProjects[prevIdx].label,
          };
        }

        if (nextIdx !== currentIndex && nextIdx !== prevIdx) {
          nextProject = {
            title: allProjects[nextIdx].title,
            slug: allProjects[nextIdx].slug,
            label: allProjects[nextIdx].label,
          };
        } else if (nextIdx !== currentIndex) {
          nextProject = {
            title: allProjects[nextIdx].title,
            slug: allProjects[nextIdx].slug,
            label: allProjects[nextIdx].label,
          };
        }
      }
    }
  } catch {
    // Graceful fallback
  }

  const caseStudySchema = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    headline: project.title,
    description: project.challenge || project.whatWeBuilt,
    author: {
      "@type": "Organization",
      name: "KreatenVibe",
      url: "https://kreatenvibe.com",
    },
    provider: {
      "@type": "Organization",
      name: "KreatenVibe",
      url: "https://kreatenvibe.com",
    },
    url: `https://kreatenvibe.com/work/${project.slug}`,
  };

  return (
    <main className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(caseStudySchema),
        }}
      />
      <ProjectDetail
        project={project}
        prevProject={prevProject}
        nextProject={nextProject}
      />
    </main>
  );
}

