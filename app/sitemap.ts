import type { MetadataRoute } from "next";
import { mainNav, site } from "@/content/site";

/** Bump when page content changes materially. */
const CONTENT_UPDATED = "2026-12-11";

export default function sitemap(): MetadataRoute.Sitemap {
  return mainNav.map((item) => ({
    url: new URL(item.href, site.url).toString(),
    lastModified: CONTENT_UPDATED,
    changeFrequency: "monthly",
    priority: item.href === "/" ? 1 : 0.8,
  }));
}
