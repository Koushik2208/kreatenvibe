/** Marketing copy for the home page. Edit text here, not in components. */

export const HOME = {
  hero: {
    eyebrow: "Websites, Apps, Dashboards",
    title: "Your business deserves a home online",
    lead: "Websites, apps, and dashboards built around how *your* business actually works, not a template forced to fit.",
    primary: { label: "Start your project", href: "/#contact" },
    secondary: { label: "See the work", href: "/#work" },
  },
  why: {
    eyebrow: "Why Kreatenvibe",
    items: [
      {
        title: "Built around you",
        body: "Shaped to your business, not a cookie-cutter theme.",
      },
      {
        title: "Fast on every phone",
        body: "Loads instantly, looks sharp everywhere.",
      },
      {
        title: "Design and build, one team",
        body: "Branding and visuals included, nothing lost between designer and developer.",
      },
      {
        title: "More than a site",
        body: "Websites, apps, dashboards, whatever your business needs to run.",
      },
    ],
  },
  process: {
    title: "How it works",
    items: [
      {
        title: "We talk",
        body: "Understand your business and what you actually need.",
      },
      {
        title: "We design and build",
        body: "Tailored to how you work, start to finish.",
      },
      {
        title: "You launch and grow",
        body: "Live, fast, and ready for customers.",
      },
    ],
  },
  work: {
    eyebrow: "Selected work",
    title: "One maker. Different businesses. Each built around them.",
  },
  testimonials: {
    eyebrow: "What clients say",
  },
  lab: {
    eyebrow: "From the Lab",
    body: "Writing and experiments on business, building, and creative ideas, including what actually works with AI.",
    cta: { label: "Read the experiments", href: "/lab" },
  },
  closing: {
    title: "Ready for a home online?",
    cta: "Start your project",
  },
} as const;
