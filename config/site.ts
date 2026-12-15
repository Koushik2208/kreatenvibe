/**
 * Site-wide constants. Every URL, nav link, email and social handle lives here
 * so a change is a one-line edit (header, footer, sitemap, JSON-LD all follow).
 */

export const SITE = {
  name: "Kreatenvibe",
  url: "https://kreatenvibe.com",
  tagline: "Websites, apps, and dashboards built around your business",
  description:
    "Kreatenvibe is a small studio that designs and builds websites, apps, and dashboards around how your business actually works.",
  email: "kreatenvibe@gmail.com",
  logo: {
    dark: "/logo/kreatenvibe-logo.png",
    light: "/logo/kreatenvibe-logo-white.png",
  },
  /** Optional external analytics dashboard; shows an "Analytics" link in admin when set. */
  analyticsUrl: "" as string,
} as const;

export const mailto = (subject?: string) =>
  `mailto:${SITE.email}${subject ? `?subject=${encodeURIComponent(subject)}` : ""}`;

export const SOCIAL_LINKS = [
  { label: "Instagram", href: "https://www.instagram.com/kreatenvibe/" },
  { label: "YouTube", href: "https://www.youtube.com/@kreatenvibe" },
  { label: "X", href: "https://x.com/kreatenvibe" },
] as const;

export const NAV_LINKS = [
  { label: "Work", href: "/#work" },
  { label: "About", href: "/about" },
  { label: "Lab", href: "/lab" },
  { label: "Contact", href: "/#contact" },
] as const;

export const FOOTER_LINKS = [
  ...NAV_LINKS.slice(0, 3),
  { label: "Contact", href: mailto() },
] as const;

export const LEGAL_LINKS = [
  { label: "Privacy", href: "/privacy" },
  { label: "Terms", href: "/terms" },
] as const;

export const PRIMARY_CTA = { label: "Start a project", href: "/#contact" } as const;

/** Lab post categories (shared by admin select + validation). */
export const POST_CATEGORIES = ["AI", "Business", "Creative"] as const;
export type PostCategory = (typeof POST_CATEGORIES)[number];
