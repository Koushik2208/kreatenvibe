"use server";

import { z } from "zod";
import slugify from "slugify";
import type { QueryFilter } from "mongoose";
import { revalidateTag } from "next/cache";
import action from "@/lib/handlers/action";
import handleError from "@/lib/handlers/error";
import { dbConnect } from "@/lib/mongoose";
import { BlogPost, type IBlogPost } from "@/database";
import { NotFoundError } from "@/lib/http-errors";
import { toPlain } from "@/lib/utils";
import {
  BlogPostSchema,
  UpdateBlogPostSchema,
  type BlogPostInput,
  type UpdateBlogPostInput,
} from "@/lib/validations/blog";

const ListParamsSchema = z.object({
  page: z.number().optional(),
  pageSize: z.number().optional(),
  query: z.string().optional(),
  filter: z.string().optional(),
  sort: z.string().optional(),
});

const IdSchema = z.object({ id: z.string().min(1, "Blog post ID is required") });

const makeSlug = (value: string) => slugify(value, { lower: true, strict: true });

const isDuplicateKey = (error: unknown) =>
  typeof error === "object" && error !== null && (error as { code?: number }).code === 11000;

const duplicateSlugError = (): ErrorResponse => ({
  success: false,
  error: { message: "That slug is already used by another post." },
  status: 409,
});

// ---------------------------------------------------------------------------
// Public reads — published posts only
// ---------------------------------------------------------------------------

export async function getPublishedPosts(limit = 100): Promise<IBlogPost[]> {
  try {
    await dbConnect();
    const posts = await BlogPost.find({ status: "published" })
      .sort({ publishedAt: -1, createdAt: -1 })
      .limit(limit)
      .lean<IBlogPost[]>();
    return toPlain<IBlogPost[]>(posts);
  } catch {
    return [];
  }
}

export async function getPostBySlug(slug: string): Promise<IBlogPost | null> {
  try {
    await dbConnect();
    const post = await BlogPost.findOne({ slug, status: "published" }).lean<IBlogPost>();
    return post ? toPlain<IBlogPost>(post) : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Admin reads
// ---------------------------------------------------------------------------

export async function getBlogPosts(
  params: PaginatedSearchParams
): Promise<
  ActionResponse<{ blogPosts: IBlogPost[]; total: number; page: number; pages: number }>
> {
  try {
    const result = await action({ params, schema: ListParamsSchema, authorize: true });
    if (result instanceof Error) throw result;

    const { page = 1, pageSize = 20, query, filter } = result.params;

    const dbQuery: QueryFilter<IBlogPost> = {};
    if (query) {
      dbQuery.$or = [
        { title: { $regex: query, $options: "i" } },
        { excerpt: { $regex: query, $options: "i" } },
      ];
    }
    if (filter === "published" || filter === "draft") dbQuery.status = filter;

    const [blogPosts, total] = await Promise.all([
      BlogPost.find(dbQuery)
        .sort({ publishedAt: -1, createdAt: -1 })
        .skip((page - 1) * pageSize)
        .limit(pageSize)
        .lean<IBlogPost[]>(),
      BlogPost.countDocuments(dbQuery),
    ]);

    return {
      success: true,
      data: { blogPosts: toPlain(blogPosts), total, page, pages: Math.ceil(total / pageSize) },
    };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}

export async function getBlogPostById(id: string): Promise<ActionResponse<IBlogPost>> {
  try {
    const result = await action({ params: { id }, schema: IdSchema, authorize: true });
    if (result instanceof Error) throw result;
    const post = await BlogPost.findById(id).lean<IBlogPost>();
    if (!post) throw new NotFoundError("Blog post");
    return { success: true, data: toPlain(post) };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}

// ---------------------------------------------------------------------------
// Mutations
// ---------------------------------------------------------------------------

export async function createBlogPost(
  params: BlogPostInput
): Promise<ActionResponse<IBlogPost>> {
  try {
    const result = await action({ params, schema: BlogPostSchema, authorize: true });
    if (result instanceof Error) throw result;

    const { publishedAt, slug, ...rest } = result.params;
    const isPublished = rest.status === "published";
    const created = await BlogPost.create({
      ...rest,
      slug: slug || makeSlug(rest.title),
      publishedAt: publishedAt ? new Date(publishedAt) : isPublished ? new Date() : undefined,
    });
    revalidateTag("sitemap-blogs", "max");
    return { success: true, data: toPlain(created.toObject()) };
  } catch (error) {
    if (isDuplicateKey(error)) return duplicateSlugError();
    return handleError(error) as ErrorResponse;
  }
}

export async function updateBlogPost(
  params: UpdateBlogPostInput
): Promise<ActionResponse<IBlogPost>> {
  try {
    const result = await action({ params, schema: UpdateBlogPostSchema, authorize: true });
    if (result instanceof Error) throw result;

    const { id, publishedAt, slug, ...rest } = result.params;
    const data: Partial<IBlogPost> = { ...rest };
    if (slug) data.slug = slug;
    if (publishedAt) data.publishedAt = new Date(publishedAt);

    if (rest.status === "published" && !data.publishedAt) {
      const existing = await BlogPost.findById(id).select("publishedAt").lean<IBlogPost>();
      if (!existing?.publishedAt) data.publishedAt = new Date();
    }

    const updated = await BlogPost.findByIdAndUpdate(id, data, {
      returnDocument: "after",
    }).lean<IBlogPost>();
    if (!updated) throw new NotFoundError("Blog post");

    revalidateTag("sitemap-blogs", "max");
    return { success: true, data: toPlain(updated) };
  } catch (error) {
    if (isDuplicateKey(error)) return duplicateSlugError();
    return handleError(error) as ErrorResponse;
  }
}

export async function deleteBlogPost(params: {
  id: string;
}): Promise<ActionResponse<{ id: string }>> {
  try {
    const result = await action({ params, schema: IdSchema, authorize: true });
    if (result instanceof Error) throw result;

    const deleted = await BlogPost.findByIdAndDelete(result.params.id);
    if (!deleted) throw new NotFoundError("Blog post");

    revalidateTag("sitemap-blogs", "max");
    return { success: true, data: { id: result.params.id } };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}
