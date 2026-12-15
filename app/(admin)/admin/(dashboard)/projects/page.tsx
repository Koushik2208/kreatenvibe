import Link from "next/link";
import { getProjects, deleteProject } from "@/lib/actions/project.action";
import { AdminPageHeader, DataTable, adminButtonClasses } from "@/components/admin/ui";
import { StatusBadge } from "@/components/ui/StatusBadge";
import AdminDeleteButton from "@/components/admin/AdminDeleteButton";
import FilterBar from "@/components/filters/FilterBar";
import { formatDate } from "@/lib/utils";

export const metadata = { title: "Projects" };

export default async function AdminProjectsPage({
  searchParams,
}: {
  searchParams: Promise<{ query?: string; filter?: string }>;
}) {
  const { query, filter } = await searchParams;
  const result = await getProjects({ query, filter, pageSize: 100 });
  const projects = result.data?.projects ?? [];

  return (
    <div>
      <AdminPageHeader
        title="Projects"
        actions={
          <Link href="/admin/projects/new" className={adminButtonClasses()}>
            New project
          </Link>
        }
      />
      <div className="mb-6">
        <FilterBar
          searchPlaceholder="Search projects…"
          filters={[
            { value: "published", label: "Live" },
            { value: "draft", label: "Draft" },
          ]}
        />
      </div>
      <DataTable
        rows={projects}
        getKey={(p) => String(p._id)}
        empty="No projects yet."
        columns={[
          { header: "Project", cell: (p) => <span className="font-semibold">{p.title}</span> },
          { header: "Category", cell: (p) => <span className="text-body">{p.category}</span> },
          {
            header: "Status",
            cell: (p) => (
              <StatusBadge status={p.status === "published" ? "live" : "draft"} />
            ),
          },
          { header: "Updated", cell: (p) => <span className="text-subtle">{formatDate(p.updatedAt!)}</span> },
          {
            header: "",
            className: "text-right",
            cell: (p) => (
              <span className="inline-flex items-center gap-4">
                <Link href={`/admin/projects/${p._id}/edit`} className="font-semibold text-accent">
                  Edit
                </Link>
                <AdminDeleteButton
                  action={async () => {
                    "use server";
                    return deleteProject({ id: String(p._id) });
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
