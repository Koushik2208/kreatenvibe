import type { Metadata } from "next";
import localFont from 'next/font/local'
import "./globals.css";

const bricolage = localFont({
  src: "./fonts/BricolageGrotesque.ttf",
  variable: "--font-bricolage",
});

const manrope = localFont({
  src: "./fonts/Manrope.ttf",
  variable: "--font-manrope",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://kreatenvibe.com"),
  title: {
    default: "KreatenVibe — Custom Business Software & Digital Solutions",
    template: "%s | KreatenVibe",
  },
  description:
    "KreatenVibe builds custom business software, CRM systems, websites, web applications, and AI-powered automation for growing businesses.",
  alternates: {
    canonical: "/",
  },
  icons: {
    icon: "/icon.png",
  },
  openGraph: {
    title: "KreatenVibe — Custom Business Software & Digital Solutions",
    description:
      "KreatenVibe builds custom business software, CRM systems, websites, web applications, and AI-powered automation for growing businesses.",
    siteName: "KreatenVibe",
    url: "https://kreatenvibe.com",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "KreatenVibe — Custom Business Software & Digital Solutions",
    description:
      "KreatenVibe builds custom business software, CRM systems, websites, web applications, and AI-powered automation for growing businesses.",
  },
};

const organizationAndWebsiteSchema = {
  "@context": "https://schema.org",
  "@graph": [
    {
      "@type": "Organization",
      "@id": "https://kreatenvibe.com/#organization",
      name: "KreatenVibe",
      url: "https://kreatenvibe.com",
      logo: {
        "@type": "ImageObject",
        "@id": "https://kreatenvibe.com/#logo",
        url: "https://kreatenvibe.com/logo/kreatenvibe-logo.png",
        caption: "KreatenVibe",
      },
      image: "https://kreatenvibe.com/logo/kreatenvibe-logo.png",
      email: "kreatenvibe@gmail.com",
      telephone: "+919354126455",
      sameAs: [
        "https://www.instagram.com/kreatenvibe/",
        "https://x.com/kreatenvibe",
        "https://www.youtube.com/@kreatenvibe",
      ],
    },
    {
      "@type": "WebSite",
      "@id": "https://kreatenvibe.com/#website",
      url: "https://kreatenvibe.com",
      name: "KreatenVibe",
      publisher: {
        "@id": "https://kreatenvibe.com/#organization",
      },
    },
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${bricolage.variable} ${manrope.variable} h-full antialiased`}
    >
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify(organizationAndWebsiteSchema),
          }}
        />
      </head>
      <body className="min-h-full flex flex-col">{children}</body>
    </html>
  );
}
