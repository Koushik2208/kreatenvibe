"use client";

import { useRef, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import { X } from "@phosphor-icons/react";
import TextEditor from "@/components/editor/TextEditor";
import AssetSelector from "@/components/admin/AssetSelector";
import {
  AdminPageHeader,
  Field,
  Panel,
  SelectInput,
  TextArea,
  TextInput,
  adminButtonClasses,
} from "@/components/admin/ui";
import { createBlogPost, updateBlogPost } from "@/lib/actions/blog.action";
import { POST_CATEGORIES } from "@/config/site";
import type { ContentStatus, IBlogPost } from "@/database";

const toDateInput = (d?: Date | string) => (d ? new Date(d).toISOString().slice(0, 10) : "");

export default function BlogPostForm({ post }: { post?: IBlogPost }) {
  const router = useRouter();
  const isEdit = !!post;

  const [title, setTitle] = useState(post?.title ?? "");
  const [slug, setSlug] = useState(post?.slug ?? "");
  const [excerpt, setExcerpt] = useState(post?.excerpt ?? "");
  const [content, setContent] = useState(post?.content ?? "");
  const [category, setCategory] = useState<string>(post?.category ?? POST_CATEGORIES[0]);
  const [status, setStatus] = useState<ContentStatus>(post?.status ?? "draft");
  const [publishedAt, setPublishedAt] = useState(toDateInput(post?.publishedAt));
  const [coverImage, setCoverImage] = useState(post?.coverImage);

  const [assetSelectorOpen, setAssetSelectorOpen] = useState(false);
  const [assetTarget, setAssetTarget] = useState<"cover" | "editor">("cover");
  const editorInsertRef = useRef<((url: string) => void) | null>(null);

  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const save = async (nextStatus: ContentStatus) => {
    setError("");
    setSaving(true);
    setStatus(nextStatus);

    const params = {
      title,
      slug: slug || undefined,
      excerpt,
      content,
      category: category as (typeof POST_CATEGORIES)[number],
      status: nextStatus,
      publishedAt: publishedAt || undefined,
      coverImage:
        coverImage?.url && coverImage.fileId
          ? { url: coverImage.url, fileId: coverImage.fileId }
          : undefined,
    };

    const result = isEdit
      ? await updateBlogPost({ id: String(post._id), ...params })
      : await createBlogPost(params);

    setSaving(false);
    if (!result.success) {
      setError(result.error?.message ?? "Something went wrong.");
      return;
    }
    router.push("/admin/blog");
    router.refresh();
  };

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        save(status);
      }}
      className="max-w-[760px]"
    >
      <AdminPageHeader
        title={isEdit ? "Edit post" : "New post"}
        back={{ href: "/admin/blog" }}
        actions={
          <>
            <button type="button" disabled={saving} onClick={() => save("draft")} className={adminButtonClasses("secondary")}>
              Save draft
            </button>
            <button type="button" disabled={saving} onClick={() => save("published")} className={adminButtonClasses()}>
              {saving ? "Saving…" : "Publish"}
            </button>
          </>
        }
      />

      <div className="space-y-5">
        <Field label="Title">
          <TextInput
            required
            value={title}
            onChange={(e) => setTitle(e.target.value)}
            placeholder="Post title"
            className="!text-xl !font-semibold"
          />
        </Field>

        <Field label="Cover image">
          <div className="flex items-center gap-4">
            {coverImage?.url ? (
              <div className="relative aspect-[16/7] w-64 overflow-hidden rounded-[0.75rem] bg-surface-2">
                <Image src={coverImage.url} alt="" fill sizes="256px" className="object-cover" unoptimized />
                <button
                  type="button"
                  aria-label="Remove cover"
                  onClick={() => setCoverImage(undefined)}
                  className="absolute right-1.5 top-1.5 flex h-5 w-5 items-center justify-center rounded-full bg-black/60 text-white"
                >
                  <X size={12} />
                </button>
              </div>
            ) : null}
            <button
              type="button"
              onClick={() => {
                setAssetTarget("cover");
                setAssetSelectorOpen(true);
              }}
              className={
                coverImage?.url
                  ? adminButtonClasses("secondary")
                  : "flex aspect-[16/7] w-full items-center justify-center rounded-[0.75rem] border border-dashed border-[#d4d4d8] bg-white text-sm text-subtle hover:border-accent"
              }
            >
              {coverImage?.url ? "Change image" : "Choose a cover image"}
            </button>
          </div>
        </Field>

        <div>
          <span className="mb-2 block text-[0.8125rem] font-semibold text-body">Content</span>
          <TextEditor
            content={content}
            output="markdown"
            onChange={(value) => setContent(value as string)}
            onImageInsert={(insert) => {
              editorInsertRef.current = insert;
              setAssetTarget("editor");
              setAssetSelectorOpen(true);
            }}
          />
        </div>
      </div>

      <Panel className="mt-6 grid gap-5 [grid-template-columns:repeat(auto-fit,minmax(200px,1fr))]">
        <Field label="Category">
          <SelectInput
            value={category}
            onChange={(e) => setCategory(e.target.value)}
            options={POST_CATEGORIES.map((c) => ({ value: c, label: c }))}
          />
        </Field>
        <Field label="Status">
          <SelectInput
            value={status}
            onChange={(e) => setStatus(e.target.value as ContentStatus)}
            options={[
              { value: "draft", label: "Draft" },
              { value: "published", label: "Published" },
            ]}
          />
        </Field>
        <Field label="Publish date" hint="Leave empty to use today when publishing.">
          <TextInput type="date" value={publishedAt} onChange={(e) => setPublishedAt(e.target.value)} />
        </Field>
        <Field label="Excerpt" className="sm:col-span-full" hint="One line shown on the Lab cards.">
          <TextArea required rows={2} value={excerpt} onChange={(e) => setExcerpt(e.target.value)} />
        </Field>
        <Field label="URL slug" className="sm:col-span-full" hint="Leave empty to generate from the title.">
          <TextInput value={slug} onChange={(e) => setSlug(e.target.value)} placeholder="auto-from-title" />
        </Field>
      </Panel>

      {error && <p className="mt-5 text-sm text-accent">{error}</p>}
      <button type="submit" className="sr-only">
        Save
      </button>

      <AssetSelector
        isOpen={assetSelectorOpen}
        onClose={() => setAssetSelectorOpen(false)}
        onSelect={(url, fileId) => {
          if (assetTarget === "cover") setCoverImage({ url, fileId: fileId ?? "" });
          else editorInsertRef.current?.(url);
        }}
      />
    </form>
  );
}
