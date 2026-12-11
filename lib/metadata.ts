import type { Metadata } from "next";
import { site } from "@/content/site";

/** Per-page metadata: title, description, canonical and Open Graph text. */
export function pageMetadata({
  title,
  description,
  path,
}: {
  title?: string;
  description: string;
  path: string;
}): Metadata {
  const ogTitle = title ? `${title} · ${site.name}` : site.name;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: { title: ogTitle, description, url: path, siteName: site.name, type: "website" },
    twitter: { card: "summary_large_image", title: ogTitle, description },
  };
}
