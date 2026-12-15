import { Metadata } from "next";
import { SITE } from "@/config/site";

export const metadata: Metadata = {
  title: "Privacy Policy | Kreatenvibe",
  description:
    "Privacy Policy for Kreatenvibe. Learn how we handle project inquiries, client communication, and operational data with strict confidentiality.",
  alternates: {
    canonical: "https://kreatenvibe.com/privacy",
  },
  openGraph: {
    title: "Privacy Policy | Kreatenvibe",
    description:
      "Privacy Policy for Kreatenvibe. Learn how we handle project inquiries, client communication, and operational data with strict confidentiality.",
    url: "https://kreatenvibe.com/privacy",
    type: "website",
  },
};

export default function PrivacyPage() {
  return (
    <div className="bg-background text-foreground">
      {/* Hero */}
      <section className="mx-auto max-w-narrow px-6 pb-16 pt-16 sm:px-10 lg:pb-24 lg:pt-24">
        <p className="font-heading text-sm font-medium uppercase tracking-[0.12em] text-accent-strong">
          Legal &amp; Transparency
        </p>

        <h1 className="mt-6 text-h1-sm font-heading font-bold">
          Privacy Policy
        </h1>

        <p className="mt-4 font-sans text-sm font-medium text-muted">
          Last updated: October 2026
        </p>

        <div className="mt-12 space-y-12 font-sans text-base leading-relaxed text-muted sm:text-lg">
          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              1. Overview
            </h2>
            <p>
              Kreatenvibe (&ldquo;we&rdquo;, &ldquo;our&rdquo;, or &ldquo;us&rdquo;) provides custom business software, CRM systems, web applications, and digital workflow engineering for growing businesses. We respect your privacy and are committed to protecting the personal and operational data you share with us.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              2. Information We Collect
            </h2>
            <p>
              When you interact with our website or submit an inquiry through our contact form, we collect:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-foreground/80">
              <li><strong>Contact Information:</strong> Your name, work email address, phone number, and company name.</li>
              <li><strong>Project Requirements:</strong> Information you provide regarding your business workflows, current software tools, operational bottlenecks, and scope requirements.</li>
              <li><strong>Technical Data:</strong> Basic anonymized logs (IP address, browser type, device information) collected automatically to ensure platform security and reliable delivery.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              3. How We Use Your Information
            </h2>
            <p>
              We use the collected information strictly for legitimate business purposes:
            </p>
            <ul className="list-disc space-y-2 pl-6 text-foreground/80">
              <li>To evaluate project feasibility and respond to your direct consultations.</li>
              <li>To prepare custom technical architecture proposals and project estimates.</li>
              <li>To maintain ongoing communication during software development engagements.</li>
              <li>We do <strong>not</strong> sell, rent, or monetize your contact details or project data to third-party advertisers.</li>
            </ul>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              4. Client Confidentiality &amp; NDAs
            </h2>
            <p>
              We treat all client business data, workflows, proprietary logic, and operational details with strict confidentiality. Non-Disclosure Agreements (NDAs) can be executed prior to deep architecture reviews upon request.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              5. Data Security &amp; Retention
            </h2>
            <p>
              We implement industry-standard security protocols to protect data against unauthorized access, loss, or alteration. We retain lead submissions only for as long as necessary to fulfill communication and legitimate project planning requirements.
            </p>
          </section>

          <section className="space-y-4">
            <h2 className="font-heading text-2xl font-bold text-foreground">
              6. Your Rights &amp; Contact
            </h2>
            <p>
              You have the right to request access to, correction of, or deletion of your personal contact information. If you have questions regarding this Privacy Policy, contact us directly:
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
