import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: "https://admel-xi.vercel.app/sitemap.xml",
    host: "https://admel-xi.vercel.app",
  };
}

