import Link from "next/link";
import { getBlogPosts, deleteBlogPost } from "@/lib/actions/blog.action";
import { AdminPageHeader, DataTable, adminButtonClasses } from "@/components/admin/ui";
import { StatusBadge } from "@/components/ui/StatusBadge";
import AdminDeleteButton from "@/components/admin/AdminDeleteButton";
import FilterBar from "@/components/filters/FilterBar";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Blog posts" };

export default async function AdminBlogPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; filter?: string }>;
}) {
  const { query, filter } = await searchParams;
  const result = await getBlogPosts({ query, filter, pageSize: 100 });
  const posts = result.data?.blogPosts ?? [];

  return (
    <div>
      <AdminPageHeader
        title="Blog posts"
        actions={
          <Link href="/admin/blog/new" className={adminButtonClasses()}>
            New post
          </Link>
        }
      />
      <div className="mb-6">
        <FilterBar
          searchPlaceholder="Search posts…"
          filters={[
            { value: "published", label: "Published" },
            { value: "draft", label: "Draft" },
          ]}
        />
      </div>
      <DataTable
        rows={posts}
        getKey={(p) => String(p._id)}
        empty="No posts yet."
        columns={[
          { header: "Title", cell: (p) => <span className="font-semibold">{p.title}</span> },
          { header: "Category", cell: (p) => <span className="text-body">{p.category}</span> },
          { header: "Status", cell: (p) => <StatusBadge status={p.status} /> },
          {
            header: "Date",
            cell: (p) => (
              <span className="text-subtle">{formatDate(p.publishedAt ?? p.createdAt!)}</span>
            ),
          },
          {
            header: "",
            className: "text-right",
            cell: (p) => (
              <span className="inline-flex items-center gap-4">
                <Link href={`/admin/blog/${p._id}/edit`} className="font-semibold text-accent">
                  Edit
                </Link>
                <AdminDeleteButton
                  action={async () => {
                    "use server";
                    return deleteBlogPost({ id: String(p._id) });
                  }}
                  confirmMessage={`Delete "${p.title}"? This cannot be undone.`}
                />
              </span>
            ),
          },
        ]}
      />
    </div>
  );
}
