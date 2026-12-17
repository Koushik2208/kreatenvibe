/** Marketing copy for the About page. */

export const ABOUT = {
  hero: {
    eyebrow: "About",
    title: "One team behind your site, app, and dashboard",
    lead: "Kreatenvibe is a small, hands-on studio. We build the websites, apps, and dashboards, and bring in trusted designers when a project needs them. You work directly with the people building it, no agency layers in between.",
  },
  story: {
    /** ImageKit; `f-auto` serves WebP/AVIF where supported. */
    portrait: "https://ik.imagekit.io/qg9tid500w/bgB-2-strong.png?tr=f-auto,w-1000" as string,
    /** 1200x630 social card: portrait padded onto the same dark background. */
    ogImage:
      "https://ik.imagekit.io/qg9tid500w/bgB-2-strong.png?tr=w-1200,h-630,cm-pad_resize,bg-141414" as string,
    portraitAlt: "Portrait of the founder of Kreatenvibe",
    title: "Specialist builder, not a one-size shop",
    paragraphs: [
      "We build fast, modern web experiences, and bring in design from people we trust when a project calls for it. You get the build and the look handled together, without juggling separate freelancers yourself.",
      "We build with AI in the loop and experiment with it constantly, sharing what we learn, so the tools we bring to your business are ones we have actually tested.",
    ],
  },
  values: {
    eyebrow: "How we work",
    items: [
      {
        title: "Direct, no middlemen",
        body: "You talk to the person building it, start to finish.",
      },
      {
        title: "Design and build together",
        body: "One team for the look and the code, so it ships whole.",
      },
      {
        title: "Built around your business",
        body: "Shaped to how you actually work, not a template.",
      },
    ],
  },
} as const;
