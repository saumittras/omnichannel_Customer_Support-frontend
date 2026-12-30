import type { MetadataRoute } from "next";

export default function sitemap(): MetadataRoute.Sitemap {
  const baseUrl = process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";
  const now = new Date();
  const routes = ["", "/about", "/pricing", "/contact", "/login", "/register"];

  return routes.map((route, idx) => ({
    url: `${baseUrl}${route}`,
    lastModified: now,
    changeFrequency: idx === 0 ? "weekly" : "monthly",
    priority: idx === 0 ? 1 : 0.8,
  }));
}
