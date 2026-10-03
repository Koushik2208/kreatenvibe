"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { ArrowUpRight } from "@phosphor-icons/react";
import type { IProject } from "@/database";

gsap.registerPlugin(ScrollTrigger);

const fallbackProjects = [
  {
    _id: "fb-1",
    title: "Mylaru Infra — Construction Operations & Management System",
    label: "Construction & Operations",
    slug: "mylaru-infra",
    challenge: "Managing project activities, expenses, procurement, budgets, and client records across fragmented spreadsheets.",
    image: "/hero/automation-card.png",
  },
  {
    _id: "fb-2",
    title: "Custom CRM & Lead Intelligence Engine",
    label: "CRM & Pipelines",
    slug: "custom-crm-lead-intelligence",
    challenge: "Scattered WhatsApp leads and Excel tracking causing lost sales.",
    image: "/hero/crm-card.png",
  },
  {
    _id: "fb-3",
    title: "Automated Billing & Invoice Dispatcher",
    label: "Finance & Billing",
    slug: "automated-billing-invoice-dispatcher",
    challenge: "Manual invoicing taking 15 hours every week with frequent errors.",
    image: "/hero/billing-card.png",
  },
];

export function SelectedWorkSection({
  projects = [],
}: {
  projects?: IProject[];
}) {
  const sectionRef = useRef<HTMLElement>(null);

  const displayList =
    projects.length > 0
      ? projects.slice(0, 3).map((p, i) => ({
        _id: String(p._id),
        title: p.title,
        label: p.label,
        slug: p.slug,
        challenge: p.challenge,
        image: p.media?.[0]?.url || fallbackProjects[i % fallbackProjects.length].image,
      }))
      : fallbackProjects;

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    if (prefersReducedMotion || !sectionRef.current) return;

    const ctx = gsap.context(() => {
      const projectItems = gsap.utils.toArray<HTMLElement>(".work-gallery-item");

      projectItems.forEach((item) => {
        const track = item.querySelector(".work-image-track");
        if (track) {
          // Starts from top (y: 0) and smoothly scrolls screenshot downwards on scroll
          gsap.fromTo(
            track,
            { yPercent: 0 },
            {
              yPercent: -28,
              ease: "none",
              scrollTrigger: {
                trigger: item,
                start: "top bottom",
                end: "bottom top",
                scrub: 1.2,
              },
            }
          );
        }
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="work"
      ref={sectionRef}
      className="relative max-w-full overflow-hidden bg-[#fbfaf8] px-6 py-24 lg:px-8 lg:py-32 border-b border-foreground/5 scroll-mt-16"
    >
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-3xl">
            <Eyebrow>Selected Work</Eyebrow>
            <h2 className="mt-4 font-heading text-4xl font-bold leading-tight text-foreground sm:text-5xl lg:text-6xl">
              Built for real business workflows.
            </h2>
            <p className="mt-4 max-w-xl font-sans text-base leading-relaxed text-muted sm:text-lg">
              Real systems solving real operational friction—built to scale with the companies running on them.
            </p>
          </div>

          <Link
            href="/work"
            className="inline-flex items-center gap-2 rounded-full border border-foreground/15 bg-white px-6 py-3 font-sans text-sm font-semibold text-foreground shadow-xs transition-colors hover:border-accent hover:text-accent self-start md:self-auto"
          >
            <span>View All Projects</span>
            <ArrowUpRight weight="bold" className="h-4 w-4" />
          </Link>
        </div>

        {/* Editorial Asymmetric Work Gallery */}
        <div className="mt-16 space-y-20 lg:space-y-28">
          {displayList.map((item, idx) => {
            const isReversed = idx % 2 === 1;
            const isMylaru =
              item.slug.includes("mylaru") ||
              item.title.toLowerCase().includes("mylaru") ||
              (displayList.length > 0 && idx === 0 && !displayList.some(p => p.slug.includes("mylaru")));

            return (
              <div
                key={item._id}
                className={`work-gallery-item grid gap-10 items-center lg:grid-cols-12 ${isReversed ? "lg:grid-flow-dense" : ""
                  }`}
              >
                {/* Fixed-Height Image Container with Top-Aligned Parallax Scroll */}
                <div
                  className={`overflow-hidden rounded-xl bg-neutral-900 shadow-xl ${idx === 0
                      ? "lg:col-span-8"
                      : isReversed
                        ? "lg:col-span-7 lg:col-start-6"
                        : "lg:col-span-7"
                    }`}
                >
                  <Link href={`/work/${item.slug}`} className="group block overflow-hidden">
                    <div className="relative h-[380px] sm:h-[460px] lg:h-[520px] w-full overflow-hidden bg-neutral-950">
                      {/* Inner taller track for smooth vertical scroll parallax starting at top */}
                      <div className="work-image-track relative h-[140%] w-full will-change-transform">
                        <Image
                          src={item.image}
                          alt={item.title}
                          fill
                          className="object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]"
                          sizes="(max-width: 768px) 100vw, 65vw"
                          unoptimized
                          priority={idx === 0}
                        />
                      </div>
                    </div>
                  </Link>
                </div>

                {/* Text Metadata + Integrated Testimonial for Mylaru Infra */}
                <div
                  className={`space-y-5 ${idx === 0
                      ? "lg:col-span-4"
                      : isReversed
                        ? "lg:col-span-5 lg:col-start-1"
                        : "lg:col-span-5"
                    }`}
                >
                  <div className="flex items-center gap-2 font-sans text-xs font-bold uppercase tracking-widest text-accent">
                    <span>0{idx + 1}</span>
                    <span>·</span>
                    <span>{item.label}</span>
                  </div>

                  <h3 className="font-heading text-2xl font-bold tracking-tight text-foreground sm:text-3xl lg:text-4xl">
                    <Link
                      href={`/work/${item.slug}`}
                      className="hover:text-accent transition-colors"
                    >
                      {item.title}
                    </Link>
                  </h3>

                  <p className="font-sans text-base leading-relaxed text-muted">
                    {item.challenge}
                  </p>

                  <div className="pt-1">
                    <Link
                      href={`/work/${item.slug}`}
                      className="inline-flex items-center gap-2 font-sans text-sm font-semibold text-foreground hover:text-accent transition-colors"
                    >
                      <span>Explore Case Study</span>
                      <ArrowUpRight weight="bold" className="h-4 w-4" />
                    </Link>
                  </div>

                  {/* Genuine Client Testimonial for Mylaru Infra Case Study */}
                  {isMylaru && (
                    <div className="mt-6 rounded-2xl border border-foreground/10 bg-white p-6 shadow-xs">
                      <div className="flex items-center justify-between gap-2 border-b border-foreground/5 pb-3">
                        <span className="font-sans text-xs font-bold uppercase tracking-wider text-accent">
                          Client Testimonial
                        </span>
                        <span className="rounded-full bg-[#f4f4f2] px-2.5 py-0.5 font-sans text-[11px] font-semibold text-foreground/70">
                          Mylaru Infra
                        </span>
                      </div>

                      <blockquote className="mt-3.5 space-y-2.5 font-sans text-xs sm:text-sm leading-relaxed text-foreground/80">
                        <p>
                          &ldquo;KreatenVibe helped us bring several parts of our construction operations into one system. From managing project activities and expenses to tracking procurement, budgets, and client-related information, the system was built around the way we actually work, rather than forcing us into a generic software solution.&rdquo;
                        </p>
                        <p>
                          &ldquo;What I appreciated most was being able to directly discuss our requirements with the developer and refine the system as the project evolved.&rdquo;
                        </p>
                        <p className="font-medium text-foreground pt-1">
                          &ldquo;It has made our day-to-day operations much more organized and given us better visibility into our projects.&rdquo;
                        </p>
                      </blockquote>
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
