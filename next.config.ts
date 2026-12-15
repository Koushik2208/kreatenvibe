import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  async redirects() {
    return [
      // Blog → Lab
      { source: "/blog", destination: "/lab", permanent: true },
      { source: "/blog/:slug", destination: "/lab/:slug", permanent: true },
      // Pages removed in the minimal redesign
      { source: "/services", destination: "/", permanent: true },
      { source: "/contact", destination: "/#contact", permanent: true },
      { source: "/work", destination: "/#work", permanent: true },
      // Slugs normalised to client names
      {
        source: "/work/mylaru-infra-construction-company-website-with-admin-dashboard",
        destination: "/work/mylaru-infra",
        permanent: true,
      },
      {
        source: "/work/hk-designs-full-stack-cinematic-portfolio-and-custom-headless-cms",
        destination: "/work/hk-designs",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
