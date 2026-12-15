/**
 * One-off data migration for the minimal redesign.
 *
 *   node scripts/migrate-redesign.mjs              # dry run (prints plan, writes nothing)
 *   node scripts/migrate-redesign.mjs --apply      # additive: backup, then write new fields (old fields kept)
 *   node scripts/migrate-redesign.mjs --cleanup    # after deploy: $unset legacy fields
 *
 * Reads MONGODB_URI / MONGODB_DB from .env.local. Backups go to scripts/backup-*.json (gitignored).
 */
import fs from "node:fs";
import path from "node:path";
import dns from "node:dns";
import { createRequire } from "node:module";

dns.setServers(["8.8.8.8", "1.1.1.1"]); // this machine's resolver refuses SRV lookups
const require = createRequire(import.meta.url);
const mongoose = require("mongoose");

const root = path.resolve(import.meta.dirname, "..");
const env = Object.fromEntries(
  fs
    .readFileSync(path.join(root, ".env.local"), "utf8")
    .split(/\r?\n/)
    .filter((l) => /^[A-Z_]+=/.test(l))
    .map((l) => {
      const i = l.indexOf("=");
      return [l.slice(0, i), l.slice(i + 1).replace(/^["']|["']$/g, "")];
    })
);

const APPLY = process.argv.includes("--apply");
const CLEANUP = process.argv.includes("--cleanup");

// ---------------------------------------------------------------------------
// Target content (copy from the design boards)
// ---------------------------------------------------------------------------

const MYLARU = {
  slug: "mylaru-infra",
  title: "Mylaru Infra",
  category: "Construction",
  industry: "Construction and design",
  location: "Andhra Pradesh",
  summary:
    "A business website with a custom dashboard to manage content, add projects, and publish blogs, plus Google Analytics and stronger Google indexing for a better online presence.",
  metric: "",
  headline: "Their whole business, now managed from one dashboard",
  intro:
    "A construction and design firm in Andhra Pradesh went from a thin online presence to a self-managed website with a custom dashboard behind it.",
  highlights: [
    { title: "Self-managed", body: "Content, projects, and blogs, all editable by the owner." },
    { title: "Analytics in place", body: "Google Analytics integrated for real visibility." },
    { title: "Found on Google", body: "Stronger indexing for a better online presence." },
  ],
  challenge:
    "Mylaru Infra had limited presence online and no simple way to keep it current. New projects, updates, and announcements all needed a developer, so the site rarely reflected the real work the firm was doing.",
  solution:
    "A business website paired with a custom dashboard that puts the owner in control:",
  solutionPoints: [
    "Manage site content without touching code",
    "Add and showcase new projects as they finish",
    "Write and publish blogs directly",
    "Google Analytics integrated for traffic and behaviour",
    "Technical work to improve Google indexing and reach",
  ],
  result:
    "Operations are more organized and the owner finally has visibility into projects. The site stays current because the team can update it themselves, and better indexing means more people find the firm online.",
  testimonial: {
    quote:
      "It has made our day-to-day operations much more organized and given us better visibility into our projects.",
    author: "Owner, Mylaru Infra",
    role: "Construction and design, Andhra Pradesh",
  },
  status: "published",
  featured: true,
  order: 2,
};

const OHRANGE = {
  slug: "ohrange",
  title: "Ohrange",
  category: "Quick-commerce",
  industry: "Quick-commerce grocery",
  location: "Hyderabad",
  summary:
    "A conversion-focused site driving app installs, with live delivery tracking front and center.",
  metric: "Over *100* app installs since launch",
  headline: "Over *100* app installs since launch",
  intro:
    "A quick-commerce grocery in Hyderabad needed a launch site that turned visitors into app users, fast.",
  highlights: [],
  challenge:
    "Ohrange delivers groceries in about ten minutes, so the site had one job: get people to download the app and order, without any friction in between.",
  solution:
    "A fast, conversion-focused site with the ten-minute delivery promise and app download front and center, plus live delivery tracking to build trust from the first visit.",
  solutionPoints: [],
  result:
    "Over 100 households have installed the app since launch, and the number keeps climbing as Ohrange expands to new zones across Hyderabad.",
  media: [],
  status: "published",
  featured: true,
  order: 1,
};

// HK Designs: condensed from the existing record. Review/edit in admin.
const HK = {
  slug: "hk-designs",
  title: "HK Designs",
  category: "Creative portfolio",
  industry: "Design and creative",
  summary:
    "A cinematic portfolio site with a custom dashboard for managing projects, case studies, media, and blog posts.",
  metric: "",
  headline: "A portfolio that moves like the work it shows",
  intro:
    "A multidisciplinary designer needed a site as considered as their work, and a way to keep it current without a developer.",
  highlights: [
    { title: "Custom dashboard", body: "Projects, media, articles, and enquiries managed in one place." },
    { title: "Case-study engine", body: "Multi-chapter stories with imagery, video, and downloadable files." },
    { title: "Fast and findable", body: "Server-rendered pages with image optimization and SEO built in." },
  ],
  status: "published",
  featured: false,
  order: 3,
};

// ---------------------------------------------------------------------------

const firstParagraph = (t = "") => t.split(/\n+/).find((p) => p.trim())?.trim() ?? "";
const plainBullets = (t = "") =>
  t
    .split("\n")
    .map((l) => l.replace(/^[•\-*]\s*/, "").trim())
    .filter(Boolean);

/** Generic best-effort mapping for records we do not hand-write (Pulse CRM, Utsav, HK remainder). */
function mapLegacy(doc) {
  return {
    category: doc.label ?? "",
    industry: doc.label ?? "",
    summary: firstParagraph(doc.challenge).slice(0, 220),
    metric: "",
    headline: doc.title,
    intro: firstParagraph(doc.whatWeBuilt),
    challenge: doc.challenge?.trim() ?? "",
    solution: firstParagraph(doc.whatWeBuilt),
    solutionPoints: plainBullets(doc.howItWorks).slice(0, 8),
    result: doc.outcome?.trim() ?? "",
    highlights: [],
  };
}

await mongoose.connect(env.MONGODB_URI, { dbName: env.MONGODB_DB });
const db = mongoose.connection.db;
const projects = db.collection("projects");
const posts = db.collection("blogposts");

if (CLEANUP) {
  const legacyP = { label: "", whatWeBuilt: "", howItWorks: "", outcome: "", coverImage: "" };
  const legacyB = { published: "", tags: "" };
  console.log(APPLY ? "" : "[dry-run unless --apply is also passed]");
  console.log("cleanup will $unset", Object.keys(legacyP), "on projects and", Object.keys(legacyB), "on blogposts");
  if (APPLY) {
    console.log(await projects.updateMany({}, { $unset: legacyP }));
    console.log(await posts.updateMany({}, { $unset: legacyB }));
  }
  await mongoose.disconnect();
  process.exit(0);
}

const allProjects = await projects.find({}).toArray();
const allPosts = await posts.find({}).toArray();

const plan = [];
for (const doc of allProjects) {
  const t = doc.title.toLowerCase();
  let set;
  if (t.startsWith("mylaru")) set = { ...MYLARU };
  else if (t.startsWith("hk designs")) set = { ...mapLegacy(doc), ...HK, challenge: mapLegacy(doc).challenge, solution: mapLegacy(doc).solution, solutionPoints: mapLegacy(doc).solutionPoints, result: "A single place to showcase work, publish writing, and manage content, built to load fast and rank well." };
  else set = { ...mapLegacy(doc), slug: doc.slug, title: doc.title.split(/\s[—–-]\s/)[0].trim(), status: "draft", featured: false };
  // keep media untouched; preserve admin-tweaked order for drafts
  plan.push({ _id: doc._id, was: doc.title, set });
}
if (!allProjects.some((d) => d.slug === OHRANGE.slug)) plan.push({ insert: OHRANGE });

console.log(`\n${APPLY ? "APPLYING" : "DRY RUN"} — projects`);
for (const p of plan)
  console.log(
    p.insert ? `+ insert  ${p.insert.title} [${p.insert.status}]` : `~ update  "${p.was}" -> ${p.set.title} [${p.set.slug ?? "(slug kept)"}] ${p.set.status}`
  );
console.log("\nblogposts");
for (const d of allPosts)
  console.log(`~ update  "${d.title.slice(0, 50)}…" -> status=${d.published ? "published" : "draft"}, category=Business`);

if (APPLY) {
  const stamp = new Date().toISOString().replace(/[:.]/g, "-");
  const file = path.join(root, "scripts", `backup-${stamp}.json`);
  fs.writeFileSync(file, JSON.stringify({ projects: allProjects, blogposts: allPosts }, null, 2));
  console.log(`\nbackup written: ${file}`);

  const now = new Date();
  for (const p of plan) {
    if (p.insert) await projects.insertOne({ ...p.insert, createdAt: now, updatedAt: now });
    else await projects.updateOne({ _id: p._id }, { $set: { ...p.set, updatedAt: now } });
  }
  for (const d of allPosts)
    await posts.updateOne(
      { _id: d._id },
      { $set: { status: d.published ? "published" : "draft", category: d.category ?? "Business" } }
    );
  console.log("done (legacy fields kept — run with --cleanup after deploying).");
}
await mongoose.disconnect();
