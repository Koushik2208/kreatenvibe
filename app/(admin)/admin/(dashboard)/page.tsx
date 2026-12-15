import Link from "next/link";
import { getBlogPosts } from "@/lib/actions/blog.action";
import { getProjects } from "@/lib/actions/project.action";
import { StatCard, Panel, adminButtonClasses } from "@/components/admin/ui";
import { StatusBadge } from "@/components/ui/StatusBadge";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Overview" };

export default async function AdminOverviewPage() {
  const [postsRes, projectsRes] = await Promise.all([
    getBlogPosts({ pageSize: 100 }),
    getProjects({ pageSize: 100 }),
  ]);
  const posts = postsRes.data?.blogPosts ?? [];
  const projects = projectsRes.data?.projects ?? [];
  const livePosts = posts.filter((p) => p.status === "published").length;
  const liveProjects = projects.filter((p) => p.status === "published").length;

  return (
    <div>
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <h1 className="font-heading text-[1.75rem] font-bold tracking-[-0.02em]">Overview</h1>
        <Link href="/admin/blog/new" className={adminButtonClasses()}>
          New post
        </Link>
      </div>

      <div className="mb-7 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
        <StatCard label="Live projects" value={liveProjects} note="published" />
        <StatCard label="Draft projects" value={projects.length - liveProjects} note="hidden from the site" />
        <StatCard label="Blog posts" value={posts.length} note={`${posts.length - livePosts} drafts`} />
      </div>

      <div className="grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(300px,1fr))]">
        <Panel title="Recent posts">
          <div className="flex flex-col gap-3.5">
            {posts.slice(0, 5).map((post) => (
              <Link
                key={String(post._id)}
                href={`/admin/blog/${post._id}/edit`}
                className="flex items-center justify-between gap-3"
              >
                <div>
                  <p className="text-sm font-semibold">{post.title}</p>
                  <p className="mt-0.5 text-xs text-subtle">
                    {post.category}, {formatDate(post.publishedAt ?? post.createdAt!)}
                  </p>
                </div>
                <StatusBadge status={post.status} />
              </Link>
            ))}
            {posts.length === 0 && <p className="text-sm text-muted">No posts yet.</p>}
          </div>
        </Panel>
        <Panel title="Recent projects">
          <div className="flex flex-col gap-3.5">
            {projects.slice(0, 5).map((p) => (
              <Link
                key={String(p._id)}
                href={`/admin/projects/${p._id}/edit`}
                className="flex items-center justify-between gap-3"
              >
                <p className="text-sm font-semibold">{p.title}</p>
                <p className="text-xs text-subtle">{p.category}</p>
              </Link>
            ))}
            {projects.length === 0 && <p className="text-sm text-muted">No projects yet.</p>}
          </div>
        </Panel>
      </div>
    </div>
  );
}
