import { ogSize, renderOgImage } from "@/lib/og";

export const alt =
  "Exotic car specialist serving Beverly Hills and West Los Angeles · Debbie Motors";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Service area · 15 miles",
    title: "An exotic car specialist, 15 miles from Beverly Hills.",
  });
}
