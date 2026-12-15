import Link from "next/link";
import { MediaFrame } from "@/components/ui/MediaFrame";
import { formatMonthYear } from "@/lib/utils";
import type { IBlogPost } from "@/database";

export function PostCard({ post }: { post: IBlogPost }) {
  return (
    <Link
      href={`/lab/${post.slug}`}
      className="block overflow-hidden rounded-panel border border-line transition-colors hover:border-[#d4d4d8]"
    >
      <MediaFrame
        media={post.coverImage?.url ? { url: post.coverImage.url } : null}
        alt={post.title}
        ratio="16/10"
        rounded="rounded-none"
        placeholder="Post image"
      />
      <div className="p-6">
        <p className="mb-2.5 text-xs uppercase tracking-[0.08em] text-subtle">
          <span className="text-accent-strong">{post.category}</span>
          {post.publishedAt ? `, ${formatMonthYear(post.publishedAt)}` : ""}
        </p>
        <h3 className="mb-2.5 font-heading text-[1.1875rem] font-bold leading-[1.3]">{post.title}</h3>
        <p className="text-sm leading-[1.6] text-muted">{post.excerpt}</p>
      </div>
    </Link>
  );
}
