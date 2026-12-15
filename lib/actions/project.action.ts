"use server";

import { z } from "zod";
import slugify from "slugify";
import type { QueryFilter } from "mongoose";
import { revalidateTag } from "next/cache";
import action from "@/lib/handlers/action";
import handleError from "@/lib/handlers/error";
import { dbConnect } from "@/lib/mongoose";
import { Project, type IProject } from "@/database";
import { NotFoundError } from "@/lib/http-errors";
import { toPlain } from "@/lib/utils";
import {
  ProjectSchema,
  UpdateProjectSchema,
  type ProjectInput,
  type UpdateProjectInput,
} from "@/lib/validations/project";

const ListParamsSchema = z.object({
  page: z.number().optional(),
  pageSize: z.number().optional(),
  query: z.string().optional(),
  filter: z.string().optional(),
  sort: z.string().optional(),
});

const IdSchema = z.object({ id: z.string().min(1, "Project ID is required") });

const makeSlug = (value: string) => slugify(value, { lower: true, strict: true });

const isDuplicateKey = (error: unknown) =>
  typeof error === "object" && error !== null && (error as { code?: number }).code === 11000;

const duplicateSlugError = (): ErrorResponse => ({
  success: false,
  error: { message: "That slug is already used by another project." },
  status: 409,
});

// ---------------------------------------------------------------------------
// Public reads — published projects only
// ---------------------------------------------------------------------------

export async function getPublishedProjects(
  opts: { featured?: boolean } = {}
): Promise<IProject[]> {
  try {
    await dbConnect();
    const query: QueryFilter<IProject> = { status: "published" };
    if (opts.featured) query.featured = true;
    const projects = await Project.find(query)
      .sort({ order: 1, createdAt: -1 })
      .lean<IProject[]>();
    return toPlain<IProject[]>(projects);
  } catch {
    return [];
  }
}

export async function getProjectBySlug(slug: string): Promise<IProject | null> {
  try {
    await dbConnect();
    const project = await Project.findOne({ slug, status: "published" }).lean<IProject>();
    return project ? toPlain<IProject>(project) : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Admin reads
// ---------------------------------------------------------------------------

export async function getProjects(
  params: PaginatedSearchParams
): Promise<
  ActionResponse<{ projects: IProject[]; total: number; page: number; pages: number }>
> {
  try {
    const result = await action({ params, schema: ListParamsSchema, authorize: true });
    if (result instanceof Error) throw result;

    const { page = 1, pageSize = 20, query, filter } = result.params;

    const dbQuery: QueryFilter<IProject> = {};
    if (query) {
      dbQuery.$or = [
        { title: { $regex: query, $options: "i" } },
        { category: { $regex: query, $options: "i" } },
      ];
    }
    if (filter === "published" || filter === "draft") dbQuery.status = filter;

    const [projects, total] = await Promise.all([
      Project.find(dbQuery)
        .sort({ order: 1, createdAt: -1 })
        .skip((page - 1) * pageSize)
        .limit(pageSize)
        .lean<IProject[]>(),
      Project.countDocuments(dbQuery),
    ]);

    return {
      success: true,
      data: { projects: toPlain(projects), total, page, pages: Math.ceil(total / pageSize) },
    };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}

export async function getProjectById(id: string): Promise<ActionResponse<IProject>> {
  try {
    const result = await action({ params: { id }, schema: IdSchema, authorize: true });
    if (result instanceof Error) throw result;
    const project = await Project.findById(id).lean<IProject>();
    if (!project) throw new NotFoundError("Project");
    return { success: true, data: toPlain(project) };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}

// ---------------------------------------------------------------------------
// Mutations
// ---------------------------------------------------------------------------

function normalize<T extends Partial<ProjectInput>>(input: T): T {
  const out = { ...input };
  if (out.testimonial && !(out.testimonial.quote && out.testimonial.author)) {
    out.testimonial = { quote: "", author: "", role: "" };
  }
  return out;
}

export async function createProject(
  params: ProjectInput
): Promise<ActionResponse<IProject>> {
  try {
    const result = await action({ params, schema: ProjectSchema, authorize: true });
    if (result instanceof Error) throw result;

    const data = normalize(result.params);
    const created = await Project.create({
      ...data,
      slug: data.slug || makeSlug(data.title),
    });
    revalidateTag("sitemap-projects", "max");
    return { success: true, data: toPlain(created.toObject()) };
  } catch (error) {
    if (isDuplicateKey(error)) return duplicateSlugError();
    return handleError(error) as ErrorResponse;
  }
}

export async function updateProject(
  params: UpdateProjectInput
): Promise<ActionResponse<IProject>> {
  try {
    const result = await action({ params, schema: UpdateProjectSchema, authorize: true });
    if (result instanceof Error) throw result;

    const { id, ...rest } = result.params;
    const data = normalize(rest);
    // Slug is only changed when explicitly provided — renaming a title never breaks URLs.
    if (!data.slug) delete data.slug;

    const updated = await Project.findByIdAndUpdate(id, data, {
      returnDocument: "after",
    }).lean<IProject>();
    if (!updated) throw new NotFoundError("Project");

    revalidateTag("sitemap-projects", "max");
    return { success: true, data: toPlain(updated) };
  } catch (error) {
    if (isDuplicateKey(error)) return duplicateSlugError();
    return handleError(error) as ErrorResponse;
  }
}

export async function deleteProject(params: {
  id: string;
}): Promise<ActionResponse<{ id: string }>> {
  try {
    const result = await action({ params, schema: IdSchema, authorize: true });
    if (result instanceof Error) throw result;

    const deleted = await Project.findByIdAndDelete(result.params.id);
    if (!deleted) throw new NotFoundError("Project");

    revalidateTag("sitemap-projects", "max");
    return { success: true, data: { id: result.params.id } };
  } catch (error) {
    return handleError(error) as ErrorResponse;
  }
}
