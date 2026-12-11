import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Debbie Motors services";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Services",
    title: "Five service pillars, one methodical approach.",
  });
}
