import type { Metadata } from "next";
import { PageHero } from "@/components/sections/PageHero";
import { Section } from "@/components/ui/Section";
import { PostCard } from "@/components/cards/PostCard";
import { getPublishedPosts } from "@/lib/actions/blog.action";
import { LAB } from "@/content/lab";

export const dynamic = "force-dynamic";

export const metadata: Metadata = {
  title: "The Lab",
  description: LAB.hero.lead,
  alternates: { canonical: "/lab" },
};

export default async function LabPage() {
  const posts = await getPublishedPosts();
  return (
    <>
      <PageHero {...LAB.hero} titleMaxCh={17} />
      <Section spacing="none" className="pt-6 pb-24">
        {posts.length === 0 ? (
          <p className="text-muted">{LAB.empty}</p>
        ) : (
          <div className="grid gap-10 md:grid-cols-2 lg:grid-cols-3">
            {posts.map((post) => (
              <PostCard key={String(post._id ?? post.slug)} post={post} />
            ))}
          </div>
        )}
      </Section>
    </>
  );
}
