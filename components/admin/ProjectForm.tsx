"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import MediaListField from "@/components/admin/MediaListField";
import {
  AdminPageHeader,
  Field,
  ListEditor,
  Panel,
  SelectInput,
  TextArea,
  TextInput,
  adminButtonClasses,
} from "@/components/admin/ui";
import { createProject, updateProject } from "@/lib/actions/project.action";
import type { ContentStatus, IProject } from "@/database";

type Form = {
  title: string;
  slug: string;
  category: string;
  industry: string;
  location: string;
  summary: string;
  metric: string;
  headline: string;
  intro: string;
  highlights: { title: string; body: string }[];
  challenge: string;
  solution: string;
  solutionPoints: string[];
  result: string;
  testimonial: { quote: string; author: string; role: string };
  media: NonNullable<IProject["media"]>;
  liveUrl: string;
  status: ContentStatus;
  featured: boolean;
  order: number;
};

const fromProject = (p?: IProject): Form => ({
  title: p?.title ?? "",
  slug: p?.slug ?? "",
  category: p?.category ?? "",
  industry: p?.industry ?? "",
  location: p?.location ?? "",
  summary: p?.summary ?? "",
  metric: p?.metric ?? "",
  headline: p?.headline ?? "",
  intro: p?.intro ?? "",
  highlights: p?.highlights ?? [],
  challenge: p?.challenge ?? "",
  solution: p?.solution ?? "",
  solutionPoints: p?.solutionPoints ?? [],
  result: p?.result ?? "",
  testimonial: {
    quote: p?.testimonial?.quote ?? "",
    author: p?.testimonial?.author ?? "",
    role: p?.testimonial?.role ?? "",
  },
  media: p?.media ?? [],
  liveUrl: p?.liveUrl ?? "",
  status: p?.status ?? "draft",
  featured: p?.featured ?? false,
  order: p?.order ?? 0,
});

export default function ProjectForm({ project }: { project?: IProject }) {
  const router = useRouter();
  const isEdit = !!project;
  const [f, setF] = useState<Form>(() => fromProject(project));
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const set = <K extends keyof Form>(key: K, value: Form[K]) => setF((prev) => ({ ...prev, [key]: value }));
  const text =
    (key: keyof Form) =>
    (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) =>
      set(key, e.target.value as never);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setSaving(true);
    const params = { ...f, slug: f.slug || undefined };
    const result = isEdit
      ? await updateProject({ id: String(project._id), ...params })
      : await createProject(params);
    setSaving(false);
    if (!result.success) {
      setError(result.error?.message ?? "Something went wrong.");
      return;
    }
    router.push("/admin/projects");
    router.refresh();
  };

  return (
    <form onSubmit={submit} className="max-w-[820px] pb-16">
      <AdminPageHeader
        title={isEdit ? "Edit project" : "New project"}
        back={{ href: "/admin/projects" }}
        actions={
          <button type="submit" disabled={saving} className={adminButtonClasses()}>
            {saving ? "Saving…" : "Save project"}
          </button>
        }
      />

      <div className="space-y-6">
        <Panel title="Basics" className="grid gap-5 sm:grid-cols-2">
          <Field label="Title (client name)">
            <TextInput required value={f.title} onChange={text("title")} placeholder="Mylaru Infra" />
          </Field>
          <Field label="URL slug" hint="Leave empty to generate from the title. Won't change when you rename.">
            <TextInput value={f.slug} onChange={text("slug")} placeholder="mylaru-infra" />
          </Field>
          <Field label="Category" hint="Short tag shown in admin, e.g. Construction.">
            <TextInput required value={f.category} onChange={text("category")} />
          </Field>
          <Field label="Industry">
            <TextInput required value={f.industry} onChange={text("industry")} placeholder="Construction and design" />
          </Field>
          <Field label="Location">
            <TextInput value={f.location} onChange={text("location")} placeholder="Andhra Pradesh" />
          </Field>
          <Field label="Live URL">
            <TextInput type="url" value={f.liveUrl} onChange={text("liveUrl")} placeholder="https://…" />
          </Field>
          <Field label="Status">
            <SelectInput
              value={f.status}
              onChange={text("status")}
              options={[
                { value: "draft", label: "Draft (hidden)" },
                { value: "published", label: "Published" },
              ]}
            />
          </Field>
          <Field label="Sort order" hint="Lower numbers come first.">
            <TextInput type="number" value={f.order} onChange={(e) => set("order", Number(e.target.value))} />
          </Field>
          <label className="flex w-fit items-center gap-2.5 sm:col-span-2">
            <input
              type="checkbox"
              checked={f.featured}
              onChange={(e) => set("featured", e.target.checked)}
              className="h-4 w-4 accent-accent"
            />
            <span className="text-sm font-semibold">Show on the home page</span>
          </label>
        </Panel>

        <Panel title="Home card" className="space-y-5">
          <Field label="Summary">
            <TextArea required value={f.summary} onChange={text("summary")} />
          </Field>
          <Field label="Highlight (optional)" hint="Wrap a number in *stars* to color it, e.g. Over *100* app installs.">
            <TextInput value={f.metric} onChange={text("metric")} />
          </Field>
        </Panel>

        <Panel title="Case study" className="space-y-5">
          <Field label="Headline" hint="Page H1. Supports *accent* emphasis.">
            <TextInput required value={f.headline} onChange={text("headline")} />
          </Field>
          <Field label="Intro">
            <TextArea required value={f.intro} onChange={text("intro")} />
          </Field>
          <Field label="Highlight cards (up to 3)">
            <ListEditor
              items={f.highlights}
              onChange={(v) => set("highlights", v)}
              newItem={() => ({ title: "", body: "" })}
              addLabel="Add highlight"
              max={3}
              renderItem={(item, update) => (
                <div className="space-y-2">
                  <TextInput value={item.title} onChange={(e) => update({ ...item, title: e.target.value })} placeholder="Title" />
                  <TextInput value={item.body} onChange={(e) => update({ ...item, body: e.target.value })} placeholder="One line" />
                </div>
              )}
            />
          </Field>
          <Field label="The challenge">
            <TextArea required rows={4} value={f.challenge} onChange={text("challenge")} />
          </Field>
          <Field label="What we built">
            <TextArea required rows={4} value={f.solution} onChange={text("solution")} />
          </Field>
          <Field label="What we built, bullet points">
            <ListEditor
              items={f.solutionPoints}
              onChange={(v) => set("solutionPoints", v)}
              newItem={() => ""}
              addLabel="Add bullet"
              renderItem={(item, update) => <TextInput value={item} onChange={(e) => update(e.target.value)} />}
            />
          </Field>
          <Field label="The result">
            <TextArea required rows={4} value={f.result} onChange={text("result")} />
          </Field>
        </Panel>

        <Panel title="Client testimonial (optional)" className="space-y-5">
          <Field label="Quote">
            <TextArea
              value={f.testimonial.quote}
              onChange={(e) => set("testimonial", { ...f.testimonial, quote: e.target.value })}
            />
          </Field>
          <div className="grid gap-5 sm:grid-cols-2">
            <Field label="Author">
              <TextInput
                value={f.testimonial.author}
                onChange={(e) => set("testimonial", { ...f.testimonial, author: e.target.value })}
                placeholder="Owner, Mylaru Infra"
              />
            </Field>
            <Field label="Role / context">
              <TextInput
                value={f.testimonial.role}
                onChange={(e) => set("testimonial", { ...f.testimonial, role: e.target.value })}
              />
            </Field>
          </div>
        </Panel>

        <Panel title="Media">
          <p className="mb-4 text-sm text-muted">
            The first item is the cover (used on the home card and the case-study header). The rest appear under “What we built”.
          </p>
          <MediaListField media={f.media} onChange={(v) => set("media", v)} />
        </Panel>
      </div>

      {error && <p className="mt-6 text-sm text-accent">{error}</p>}
    </form>
  );
}
