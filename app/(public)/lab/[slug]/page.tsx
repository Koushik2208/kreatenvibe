import type { Metadata } from "next";
import { notFound } from "next/navigation";
import ReactMarkdown from "react-markdown";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { TextLink } from "@/components/ui/TextLink";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { getPostBySlug } from "@/lib/actions/blog.action";
import { formatMonthYear, readingTime, truncateCleanly } from "@/lib/utils";
import { LAB } from "@/content/lab";
import { SITE } from "@/config/site";

export const dynamic = "force-dynamic";

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) return { title: "Post not found" };

  const description = truncateCleanly(post.excerpt, 155);
  const url = `${SITE.url}/lab/${post.slug}`;
  const images = post.coverImage?.url ? [post.coverImage.url] : [`${SITE.url}${SITE.logo.dark}`];

  return {
    title: post.title,
    description,
    alternates: { canonical: url },
    openGraph: {
      title: post.title,
      description,
      url,
      type: "article",
      publishedTime: post.publishedAt ? String(post.publishedAt) : undefined,
      images,
    },
    twitter: { card: "summary_large_image", title: post.title, description, images },
  };
}

export default async function LabPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPostBySlug(slug);
  if (!post) notFound();

  const schema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    headline: post.title,
    description: post.excerpt,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    image: post.coverImage?.url,
    author: { "@type": "Organization", name: SITE.name, url: SITE.url },
    mainEntityOfPage: `${SITE.url}/lab/${post.slug}`,
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />

      <Section size="narrow" spacing="none" className="pt-16 pb-8">
        <TextLink href="/lab" tone="back">
          {LAB.post.back}
        </TextLink>
        <Eyebrow className="mb-5 mt-7">{LAB.post.eyebrow}</Eyebrow>
        <Heading as="h1" size="h1-sm" className="!text-[clamp(2.125rem,4.6vw,3.5rem)] !leading-[1.08]">
          {post.title}
        </Heading>
        <p className="mt-5 text-sm text-subtle">
          {[formatMonthYear(post.publishedAt), `${readingTime(post.content)} min read`]
            .filter(Boolean)
            .join(", ")}
        </p>
      </Section>

      {post.coverImage?.url && (
        <Section size="default" spacing="none" className="pb-2 pt-4">
          <MediaFrame media={{ url: post.coverImage.url }} alt={post.title} ratio="16/9" priority />
        </Section>
      )}

      <Section size="prose" spacing="none" className="pt-12 pb-10">
        <div className="kv-prose">
          <ReactMarkdown
            components={{
              // Authors write "##" headings inside posts; the page title is the only h1.
              h1: ({ children }) => <h2>{children}</h2>,
              a: ({ href, children }) => (
                <a
                  href={href}
                  target={href?.startsWith("http") ? "_blank" : undefined}
                  rel={href?.startsWith("http") ? "noopener noreferrer" : undefined}
                >
                  {children}
                </a>
              ),
            }}
          >
            {post.content}
          </ReactMarkdown>
        </div>
      </Section>

      <Section size="prose" spacing="none" className="pb-10">
        <div className="flex flex-wrap items-center justify-between gap-4 border-t border-line pt-7">
          <p className="text-sm text-muted">{LAB.post.author}</p>
          <TextLink href="/lab" className="!font-sans !font-semibold">
            {LAB.post.more}
          </TextLink>
        </div>
      </Section>
    </>
  );
}
