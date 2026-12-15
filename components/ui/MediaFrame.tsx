import Image from "next/image";
import { cn } from "@/lib/utils";

export type MediaSource = { url: string; type?: "image" | "video"; alt?: string };

const RATIOS = {
  "4/3": "aspect-[4/3]",
  "16/9": "aspect-[16/9]",
  "16/10": "aspect-[16/10]",
  "16/7": "aspect-[16/7]",
} as const;

/**
 * One component for every image/video slot. Shows a neutral fill when no media
 * is set, so pages look intentional while content is still being uploaded.
 */
export function MediaFrame({
  media,
  alt = "",
  ratio = "16/9",
  rounded = "rounded-panel",
  fit = "cover",
  priority,
  placeholder,
  className,
}: {
  media?: MediaSource | null;
  alt?: string;
  ratio?: keyof typeof RATIOS;
  rounded?: string;
  fit?: "cover" | "contain";
  priority?: boolean;
  placeholder?: string;
  className?: string;
}) {
  return (
    <div
      className={cn(
        "relative w-full overflow-hidden bg-surface-2",
        RATIOS[ratio],
        rounded,
        className
      )}
    >
      {media?.type === "video" ? (
        <video
          src={media.url}
          autoPlay
          muted
          loop
          playsInline
          preload="metadata"
          className="h-full w-full object-cover"
        />
      ) : media ? (
        <Image
          src={media.url}
          alt={media.alt || alt}
          fill
          unoptimized
          priority={priority}
          sizes="(max-width: 768px) 100vw, 60vw"
          className={cn(fit === "cover" ? "object-cover object-top" : "object-contain")}
        />
      ) : placeholder ? (
        <span className="absolute inset-0 flex items-center justify-center text-sm text-subtle">
          {placeholder}
        </span>
      ) : null}
    </div>
  );
}
