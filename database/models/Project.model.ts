import { Schema, model, models, Types } from "mongoose";

export type ContentStatus = "draft" | "published";

export interface IMedia {
  url: string;
  fileId: string;
  type: "image" | "video";
  alt?: string;
}

export interface IProject {
  _id?: Types.ObjectId;
  /** Client / project name, e.g. "Mylaru Infra". */
  title: string;
  slug: string;
  /** Short tag shown in admin, e.g. "Construction". */
  category: string;
  industry: string;
  location?: string;
  /** Card blurb on home. */
  summary: string;
  /** Card highlight; supports *accent* emphasis, e.g. "Over *100* app installs". */
  metric?: string;
  /** Case-study H1; supports *accent* emphasis. */
  headline: string;
  intro: string;
  highlights?: { title: string; body: string }[];
  challenge: string;
  solution: string;
  solutionPoints?: string[];
  result: string;
  testimonial?: { quote: string; author: string; role?: string };
  /** First item is the cover. */
  media?: IMedia[];
  liveUrl?: string;
  status: ContentStatus;
  featured: boolean;
  order: number;
  createdAt?: Date;
  updatedAt?: Date;
}

const MediaSchema = new Schema<IMedia>(
  {
    url: { type: String, required: true },
    fileId: { type: String, required: true },
    type: { type: String, enum: ["image", "video"], required: true },
    alt: { type: String },
  },
  { _id: false }
);

const ProjectSchema = new Schema<IProject>(
  {
    title: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
    category: { type: String, required: true },
    industry: { type: String, required: true },
    location: { type: String },
    summary: { type: String, required: true },
    metric: { type: String },
    headline: { type: String, required: true },
    intro: { type: String, required: true },
    highlights: {
      type: [new Schema({ title: String, body: String }, { _id: false })],
      default: [],
    },
    challenge: { type: String, required: true },
    solution: { type: String, required: true },
    solutionPoints: { type: [String], default: [] },
    result: { type: String, required: true },
    testimonial: {
      quote: { type: String },
      author: { type: String },
      role: { type: String },
    },
    media: { type: [MediaSchema], default: [] },
    liveUrl: { type: String },
    status: { type: String, enum: ["draft", "published"], default: "draft" },
    featured: { type: Boolean, default: false },
    order: { type: Number, default: 0 },
  },
  { timestamps: true }
);

ProjectSchema.index({ status: 1, featured: 1, order: 1 });

const Project = models?.Project || model<IProject>("Project", ProjectSchema);
export default Project;
