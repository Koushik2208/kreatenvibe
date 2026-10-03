import type { Metadata } from "next";
import { getBlogPosts } from "@/lib/actions/blog.action";
import BlogCard from "@/components/cards/BlogCard";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "Engineering, CRM & Business Systems Blog | KreatenVibe",
  description:
    "Articles, architectural insights, and practical notes on building custom business software, CRM systems, and operational automation.",
  alternates: {
    canonical: "https://kreatenvibe.com/blog",
  },
  openGraph: {
    title: "Engineering, CRM & Business Systems Blog | KreatenVibe",
    description:
      "Articles, architectural insights, and practical notes on building custom business software, CRM systems, and operational automation.",
    url: "https://kreatenvibe.com/blog",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Engineering, CRM & Business Systems Blog | KreatenVibe",
    description:
      "Articles, architectural insights, and practical notes on building custom business software, CRM systems, and operational automation.",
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
      name: "Blog",
      item: "https://kreatenvibe.com/blog",
    },
  ],
};

export default async function BlogPage() {
  const result = await getBlogPosts({ pageSize: 100 }, true);
  const posts = result.data?.blogPosts ?? [];

  return (
    <main className="bg-background text-foreground">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema),
        }}
      />
      <section className="mx-auto max-w-7xl px-6 pb-16 pt-20 lg:px-8 lg:pt-32">
        <div className="max-w-4xl">
          <p className="font-sans text-sm font-semibold uppercase tracking-[0.18em] text-accent">
            Blog
          </p>
          <h1 className="mt-6 font-heading text-5xl font-bold leading-[0.95] tracking-tight sm:text-6xl lg:text-7xl">
            Notes on building business software.
          </h1>
        </div>
      </section>

      <section className="mx-auto max-w-7xl px-6 pb-24 lg:px-8 lg:pb-32">
        {posts.length === 0 ? (
          <p className="font-sans text-lg text-muted">
            No posts published yet.
          </p>
        ) : (
          <div className="grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <BlogCard key={String(post._id)} post={post} />
            ))}
          </div>
        )}
      </section>
    </main>
  );
}
