"use client";

import { useState } from "react";
import Image from "next/image";
import { CaretLeft, CaretRight, FilmSlate, X } from "@phosphor-icons/react";
import AssetSelector from "@/components/admin/AssetSelector";
import { TextInput, adminButtonClasses } from "@/components/admin/ui";
import type { IMedia } from "@/database";

/** Ordered media gallery with alt text. First item is the project cover. */
export default function MediaListField({
  media,
  onChange,
}: {
  media: IMedia[];
  onChange: (next: IMedia[]) => void;
}) {
  const [open, setOpen] = useState(false);

  const move = (i: number, dir: -1 | 1) => {
    const next = [...media];
    [next[i], next[i + dir]] = [next[i + dir], next[i]];
    onChange(next);
  };

  return (
    <div>
      {media.length > 0 && (
        <div className="mb-4 grid grid-cols-2 gap-4 sm:grid-cols-3">
          {media.map((item, i) => (
            <div key={item.fileId} className="space-y-2">
              <div className="relative aspect-video overflow-hidden rounded-[0.625rem] bg-surface-2">
                {item.type === "video" ? (
                  <div className="flex h-full items-center justify-center">
                    <FilmSlate size={28} className="text-muted" />
                  </div>
                ) : (
                  <Image src={item.url} alt="" fill sizes="240px" className="object-cover object-top" unoptimized />
                )}
                {i === 0 && (
                  <span className="absolute left-1.5 top-1.5 rounded-full bg-ink px-2 py-0.5 text-[10px] font-semibold text-white">
                    Cover
                  </span>
                )}
                <button
                  type="button"
                  aria-label="Remove"
                  onClick={() => onChange(media.filter((_, j) => j !== i))}
                  className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white"
                >
                  <X size={12} />
                </button>
                <div className="absolute inset-x-1.5 bottom-1.5 flex justify-between">
                  <button
                    type="button"
                    disabled={i === 0}
                    onClick={() => move(i, -1)}
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white disabled:opacity-30"
                  >
                    <CaretLeft size={12} />
                  </button>
                  <button
                    type="button"
                    disabled={i === media.length - 1}
                    onClick={() => move(i, 1)}
                    className="flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white disabled:opacity-30"
                  >
                    <CaretRight size={12} />
                  </button>
                </div>
              </div>
              <TextInput
                value={item.alt ?? ""}
                onChange={(e) => onChange(media.map((m, j) => (j === i ? { ...m, alt: e.target.value } : m)))}
                placeholder="Alt text"
                className="!py-1.5 !text-xs"
              />
            </div>
          ))}
        </div>
      )}
      <button type="button" onClick={() => setOpen(true)} className={adminButtonClasses("secondary")}>
        {media.length ? "Add more media" : "Choose media"}
      </button>
      <AssetSelector
        isOpen={open}
        onClose={() => setOpen(false)}
        accept="all"
        multiple
        onSelectMultiple={(items) => {
          const seen = new Set(media.map((m) => m.fileId));
          onChange([...media, ...items.filter((it) => !seen.has(it.fileId))]);
        }}
      />
    </div>
  );
}
