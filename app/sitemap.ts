import type { MetadataRoute } from "next";
import { unstable_cache } from "next/cache";
import { dbConnect } from "@/lib/mongoose";
import { BlogPost, Project } from "@/database";
import { SITE } from "@/config/site";

type ChangeFrequency = NonNullable<MetadataRoute.Sitemap[number]["changeFrequency"]>;
type DynamicEntry = { slug: string; updatedAt: Date };

const STATIC_ROUTES: { path: string; changeFrequency: ChangeFrequency; priority: number }[] = [
  { path: "", changeFrequency: "weekly", priority: 1.0 },
  { path: "/work", changeFrequency: "weekly", priority: 0.9 },
  { path: "/about", changeFrequency: "monthly", priority: 0.7 },
  { path: "/lab", changeFrequency: "weekly", priority: 0.8 },
  { path: "/privacy", changeFrequency: "yearly", priority: 0.3 },
  { path: "/terms", changeFrequency: "yearly", priority: 0.3 },
];

// Cached per hour; admin mutations call revalidateTag() to refresh immediately.
const getPosts = unstable_cache(
  async (): Promise<DynamicEntry[]> => {
    try {
      await dbConnect();
      return await BlogPost.find({ status: "published" })
        .select("slug updatedAt")
        .sort({ publishedAt: -1 })
        .lean<DynamicEntry[]>();
    } catch {
      return [];
    }
  },
  ["sitemap-blogs"],
  { revalidate: 3600, tags: ["sitemap-blogs"] }
);

const getProjects = unstable_cache(
  async (): Promise<DynamicEntry[]> => {
    try {
      await dbConnect();
      return await Project.find({ status: "published" })
        .select("slug updatedAt")
        .sort({ order: 1 })
        .lean<DynamicEntry[]>();
    } catch {
      return [];
    }
  },
  ["sitemap-projects"],
  { revalidate: 3600, tags: ["sitemap-projects"] }
);

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [posts, projects] = await Promise.all([getPosts(), getProjects()]);

  return [
    ...STATIC_ROUTES.map((r) => ({
      url: `${SITE.url}${r.path}`,
      lastModified: new Date(),
      changeFrequency: r.changeFrequency,
      priority: r.priority,
    })),
    ...posts.map((p) => ({
      url: `${SITE.url}/lab/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "weekly" as const,
      priority: 0.6,
    })),
    ...projects.map((p) => ({
      url: `${SITE.url}/work/${p.slug}`,
      lastModified: p.updatedAt,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];
}
