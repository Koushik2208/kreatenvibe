import { z } from "zod";
import { POST_CATEGORIES } from "@/config/site";

export const BlogPostSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers and hyphens only")
    .optional()
    .or(z.literal("")),
  excerpt: z.string().trim().min(1, "Excerpt is required"),
  content: z.string().min(1, "Content is required"),
  category: z.enum(POST_CATEGORIES),
  coverImage: z
    .object({ url: z.string().url("Invalid image URL"), fileId: z.string().min(1) })
    .optional(),
  status: z.enum(["draft", "published"]).optional(),
  publishedAt: z.union([z.date(), z.string()]).optional(),
});

export const UpdateBlogPostSchema = BlogPostSchema.partial().extend({
  id: z.string().min(1, "Blog post ID is required"),
});

export type BlogPostInput = z.infer<typeof BlogPostSchema>;
export type UpdateBlogPostInput = z.infer<typeof UpdateBlogPostSchema>;
