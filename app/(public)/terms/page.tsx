import { Metadata } from "next";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Terms of Service | Kreatenvibe",
  description:
    "Terms of Service for Kreatenvibe. Guidelines and terms governing custom software engineering engagements, IP ownership, and project collaboration.",
  alternates: {
    canonical: "https://kreatenvibe.com/terms",
  },
  openGraph: {
    title: "Terms of Service | Kreatenvibe",
    description:
      "Terms of Service for Kreatenvibe. Guidelines and terms governing custom software engineering engagements, IP ownership, and project collaboration.",
    url: "https://kreatenvibe.com/terms",
    type: "website",
  },
};

export default function TermsPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="mx-auto max-w-narrow px-6 pb-16 pt-16 sm:px-10 lg:pb-24 lg:pt-24">
        <p className="font-heading text-sm font-medium uppercase tracking-[0.12em] text-accent-strong">
          Legal &amp; Transparency
        </p>

        <h1 className="mt-6 text-h1-sm font-heading font-bold">
          Terms of Service
        </h1>

        <p className="mt-4 font-sans text-sm font-medium text-muted">
          Last updated: October 2026
        </p>

        <div className="mt-12 space-y-12 font-sans text-base leading-relaxed text-muted sm:text-lg">
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              1. Acceptance of Terms
            </h2>
            <p>
              By accessing the Kreatenvibe website or engaging our custom software development and engineering services, you agree to comply with and be bound by these Terms of Service. If you disagree with any portion of these terms, please contact us prior to initiating project work.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              2. Custom Software &amp; Engineering Services
            </h2>
            <p>
              Kreatenvibe designs, architectures, and develops custom digital systems, CRM platforms, internal dashboards, and workflow automations. Each client project is executed under an agreed Statement of Work (SOW) or proposal defining scope, timeline, milestones, and deliverables.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              3. Intellectual Property (IP) Ownership
            </h2>
            <p>
              Unless otherwise specified in a custom agreement:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-foreground/80">
              <li><strong>Client IP:</strong> Upon final milestone completion and settlement of invoices, the client retains 100% full ownership of custom source code, databases, design assets, and business logic created specifically for their engagement.</li>
              <li><strong>Pre-existing Tools:</strong> Standard open-source libraries, frameworks, or third-party APIs used in development remain subject to their respective open-source licenses.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              4. Client Responsibilities
            </h2>
            <p>
              Smooth project delivery relies on timely collaboration. Clients agree to provide necessary workflow requirements, system access credentials, feedback, and milestone approvals within reasonable project timelines.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              5. Warranties &amp; Ongoing Support
            </h2>
            <p>
              We stand behind our code. Projects include a post-launch warranty period to resolve any bugs or defects in scope. Ongoing support, maintenance SLAs, and incremental feature development are provided under agreed service plans.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              6. Contact &amp; Inquiries
            </h2>
            <p>
              For legal questions regarding our terms or custom enterprise contracts, contact our engineering and management team:
            </p>
            <div className="rounded-2xl border border-foreground/10 bg-[#f7f6f3] p-6 text-sm text-foreground">
              <p className="font-bold">Kreatenvibe</p>
              <p className="mt-1 text-muted">Email: <a href={`mailto:${SITE.email}`} className="text-accent underline">{SITE.email}</a></p>
            </div>
          </section>
        </div>
      </section>

      {/* Back to Home CTA */}

    </div>
  );
}
