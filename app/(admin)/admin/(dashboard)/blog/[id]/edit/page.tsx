import { notFound } from "next/navigation";
import BlogPostForm from "@/components/admin/BlogPostForm";
import { getBlogPostById } from "@/lib/actions/blog.action";

export const metadata = { title: "Edit post" };

export default async function EditBlogPostPage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const result = await getBlogPostById(id);
  if (!result.success || !result.data) notFound();
  return <BlogPostForm post={result.data} />;
}
