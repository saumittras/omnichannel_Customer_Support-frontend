import type { MetadataRoute } from "next";

export default function robots(): MetadataRoute.Robots {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  return {
    rules: [
      {
        userAgent: "*",
        allow: ["/", "/about", "/pricing", "/contact", "/login", "/register"],
        disallow: [
          "/inbox",
          "/channels",
          "/catalog",
          "/knowledge-base",
          "/ai-settings",
          "/team",
          "/billing",
          "/super-admin",
          "/api/",
        ],
      },
    ],
    sitemap: `${baseUrl}/sitemap.xml`,
  };
}
