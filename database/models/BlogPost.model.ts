import { Schema, model, models, Types } from "mongoose";
import type { ContentStatus } from "./Project.model";

export interface IBlogPost {
  _id?: Types.ObjectId;
  title: string;
  slug: string;
  excerpt: string;
  /** Markdown. */
  content: string;
  category: string;
  coverImage?: { url: string; fileId: string };
  status: ContentStatus;
  publishedAt?: Date;
  createdAt?: Date;
  updatedAt?: Date;
}

const BlogPostSchema = new Schema<IBlogPost>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    excerpt: { type: String, required: true },
    content: { type: String, required: true },
    category: { type: String, required: true, default: "Business" },
    coverImage: {
      url: { type: String },
      fileId: { type: String, default: "" },
    },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    publishedAt: { type: Date },
  },
  { timestamps: true }
);

BlogPostSchema.index({ status: 1, publishedAt: -1 });

const BlogPost = models?.BlogPost || model<IBlogPost>("BlogPost", BlogPostSchema);
export default BlogPost;
