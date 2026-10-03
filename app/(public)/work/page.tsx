import type { Metadata } from "next";
import Link from "next/link";
import { getProjects } from "@/lib/actions/project.action";
import ProjectCard from "@/components/cards/ProjectCard";
import type { IProject } from "@/database";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Case Studies & Selected Work | KreatenVibe",
  description:
    "Explore custom business software case studies, CRMs, and operational platforms engineered for growing companies by KreatenVibe.",
  alternates: {
    canonical: "https://kreatenvibe.com/work",
  },
  openGraph: {
    title: "Case Studies & Selected Work | KreatenVibe",
    description:
      "Explore custom business software case studies, CRMs, and operational platforms engineered for growing companies by KreatenVibe.",
    url: "https://kreatenvibe.com/work",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Case Studies & Selected Work | KreatenVibe",
    description:
      "Explore custom business software case studies, CRMs, and operational platforms engineered for growing companies by KreatenVibe.",
  },
};

const breadcrumbSchema = {
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [
    {
      "@type": "ListItem",
      position: 1,
      name: "Home",
      item: "https://kreatenvibe.com",
    },
    {
      "@type": "ListItem",
      position: 2,
      name: "Work",
      item: "https://kreatenvibe.com/work",
    },
  ],
};

const canonicalFallbackWork: Partial<IProject>[] = [
  {
    title: "Mylaru Infra — Construction Operations & Management System",
    label: "Construction & Operations",
    slug: "mylaru-infra",
    challenge: "Managing project activities, expenses, procurement, budgets, and client records across fragmented spreadsheets.",
    media: [
      {
        url: "/hero/automation-card.png",
        fileId: "fb-m1",
        type: "image",
      },
    ],
  },
  {
    title: "Custom CRM & Lead Intelligence Engine",
    label: "CRM & Pipelines",
    slug: "custom-crm-lead-intelligence",
    challenge: "Scattered WhatsApp leads and Excel tracking causing lost sales.",
    media: [
      {
        url: "/hero/crm-card.png",
        fileId: "fb-crm",
        type: "image",
      },
    ],
  },
  {
    title: "Automated Billing & Invoice Dispatcher",
    label: "Finance & Billing",
    slug: "automated-billing-invoice-dispatcher",
    challenge: "Manual invoicing taking 15 hours every week with frequent errors.",
    media: [
      {
        url: "/hero/billing-card.png",
        fileId: "fb-bill",
        type: "image",
      },
    ],
  },
];

export default async function WorkPage() {
  const result = await getProjects({ pageSize: 100 });
  const dbProjects = result.data?.projects ?? [];
  const projects = dbProjects.length > 0 ? dbProjects : (canonicalFallbackWork as IProject[]);

  return (
    <main className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      {/* Hero */}
      <section className="mx-auto max-w-7xl px-6 pb-24 pt-20 lg:px-8 lg:pb-32 lg:pt-32">
        <div className="max-w-5xl">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Work
          </p>

          <h1 className="mt-6 font-heading text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-8xl">
            Practical software for real business workflows.
          </h1>

          <p className="mt-8 max-w-3xl font-sans text-lg leading-8 text-muted sm:text-xl">
            Every project starts with a business problem. We turn complex
            processes into reliable digital systems that are easier to manage,
            easier to use, and ready to grow.
          </p>
        </div>
      </section>

      {/* Projects */}
      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8 lg:pb-32">
        {projects.length === 0 ? (
          <p className="font-sans text-lg text-muted">
            Projects are coming soon.
          </p>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
            {projects.map((project, index) => (
              <ProjectCard
                key={String(project._id || project.slug)}
                project={project}
                index={index}
              />
            ))}
          </div>
        )}
      </section>

      {/* CTA */}
      <section className="bg-[#f4f4f2]">
        <div className="mx-auto max-w-7xl px-6 py-24 lg:px-8 lg:py-32">
          <div className="max-w-4xl">
            <p className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-accent">
              Start a Project
            </p>

            <h2 className="mt-6 font-heading text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
              Have a business problem worth solving?
            </h2>

            <p className="mt-8 max-w-3xl font-sans text-lg leading-8 text-muted sm:text-xl">
              Tell us what is taking too much time, creating friction, or
              holding your team back. We can help you work out the right
              digital solution.
            </p>

            <Link
              href="/contact"
              className="mt-10 inline-flex rounded-full bg-accent px-7 py-3.5 font-sans text-sm font-semibold text-white"
            >
              Discuss Your Business Needs
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
