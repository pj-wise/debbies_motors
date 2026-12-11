import type { MetadataRoute } from "next";
import { mainNav, site, specialismNav } from "@/content/site";

/** Bump when page content changes materially. */
const CONTENT_UPDATED = "2026-12-11";

const priority: Record<string, number> = {
  "/": 1,
  "/services": 0.9,
  "/marques/ferrari": 0.9,
  "/marques/lamborghini": 0.9,
  "/marques/bugatti": 0.8,
  "/service-area": 0.8,
  "/contact": 0.8,
};

export default function sitemap(): MetadataRoute.Sitemap {
  const routes = [...new Set([...mainNav, ...specialismNav].map((i) => i.href))];
  return routes.map((href) => ({
    url: new URL(href, site.url).toString(),
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: priority[href] ?? 0.7,
  }));
}
