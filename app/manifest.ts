import type { MetadataRoute } from "next";
import { site } from "@/content/site";

export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${site.name}: Exotic Car Specialist, Beverly Hills`,
    short_name: site.name,
    description: site.description,
    start_url: "/",
    display: "browser",
    background_color: "#f4efe6",
    theme_color: "#211e1b",
    icons: [
      { src: "/images/icon-192.png", sizes: "192x192", type: "image/png" },
      { src: "/images/logo-512.png", sizes: "512x512", type: "image/png" },
    ],
  };
}
