import Image from "next/image";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";

/** Portrait intrinsic size (4:5). Keep in sync with the uploaded file. */
const PORTRAIT_WIDTH = 1122;
const PORTRAIT_HEIGHT = 1402;

export function AboutIntro({
  hero,
  story,
}: {
  hero: { eyebrow: string; title: string; lead: string };
  story: {
    portrait: string;
    portraitAlt: string;
    title: string;
    paragraphs: readonly string[];
  };
}) {
  return (
    <section className="py-14 lg:py-22">
      <div className="mx-auto w-full max-w-wide px-10">
        <Eyebrow className="mb-6">{hero.eyebrow}</Eyebrow>
        <Heading as="h1" size="h1" className="max-w-[18ch]">
          {hero.title}
        </Heading>
        <p className="text-lead mt-7 max-w-[54ch] text-body">{hero.lead}</p>

        <div className="mt-14 grid items-center gap-10 lg:mt-20 lg:grid-cols-[42fr_58fr] lg:gap-14">
          <Image
            src={story.portrait}
            alt={story.portraitAlt}
            width={PORTRAIT_WIDTH}
            height={PORTRAIT_HEIGHT}
            priority={false}
            // Remote (ImageKit) URLs are already CDN-optimised; local files go through next/image.
            unoptimized={story.portrait.startsWith("http")}
            sizes="(min-width: 1024px) 42vw, (min-width: 420px) 420px, 100vw"
            className="h-auto w-full max-w-[420px] rounded-panel lg:max-w-none"
          />
          <div>
            <Heading size="h2" className="mb-5 !text-[clamp(1.5rem,3vw,2.125rem)]">
              {story.title}
            </Heading>
            <div className="space-y-4 text-base leading-[1.65] text-body">
              {story.paragraphs.map((p) => (
                <p key={p}>{p}</p>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
