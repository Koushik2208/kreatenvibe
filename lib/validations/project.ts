import { z } from "zod";

const optionalText = z.string().trim().optional().or(z.literal(""));

export const MediaSchema = z.object({
  url: z.string().url("Invalid media URL"),
  fileId: z.string().min(1),
  type: z.enum(["image", "video"]),
  alt: optionalText,
});

export const ProjectSchema = z.object({
  title: z.string().trim().min(1, "Title is required"),
  slug: z
    .string()
    .trim()
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, "Lowercase letters, numbers and hyphens only")
    .optional()
    .or(z.literal("")),
  category: z.string().trim().min(1, "Category is required"),
  industry: z.string().trim().min(1, "Industry is required"),
  location: optionalText,
  summary: z.string().trim().min(1, "Summary is required"),
  metric: optionalText,
  headline: z.string().trim().min(1, "Headline is required"),
  intro: z.string().trim().min(1, "Intro is required"),
  highlights: z
    .array(z.object({ title: z.string().trim().min(1), body: z.string().trim().min(1) }))
    .max(3)
    .optional(),
  challenge: z.string().trim().min(1, "Challenge is required"),
  solution: z.string().trim().min(1, "Solution is required"),
  solutionPoints: z.array(z.string().trim().min(1)).optional(),
  result: z.string().trim().min(1, "Result is required"),
  testimonial: z
    .object({
      quote: z.string().trim(),
      author: z.string().trim(),
      role: optionalText,
    })
    .optional(),
  media: z.array(MediaSchema).optional(),
  liveUrl: z.string().url("Invalid live URL").optional().or(z.literal("")),
  status: z.enum(["draft", "published"]).optional(),
  featured: z.boolean().optional(),
  order: z.number().optional(),
});

export const UpdateProjectSchema = ProjectSchema.partial().extend({
  id: z.string().min(1, "Project ID is required"),
});

export type ProjectInput = z.infer<typeof ProjectSchema>;
export type UpdateProjectInput = z.infer<typeof UpdateProjectSchema>;
