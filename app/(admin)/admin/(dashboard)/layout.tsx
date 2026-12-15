import { redirect } from "next/navigation";
import { auth } from "@/auth";
import AdminSidebar from "@/components/admin/AdminSidebar";

export default async function AdminDashboardLayout({ children }: { children: React.ReactNode }) {
  const session = await auth();
  if (!session?.user) redirect("/admin/login");

  return (
    <div className="flex h-screen flex-col overflow-hidden bg-admin-bg md:flex-row">
      <AdminSidebar email={session.user.email} />
      <main className="min-h-0 min-w-0 flex-1 overflow-y-auto px-5 py-7 sm:px-10">{children}</main>
    </div>
  );
}
