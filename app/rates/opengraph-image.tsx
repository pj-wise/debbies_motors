import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Debbie Motors rates and FAQ";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Rates & FAQ", title: "Consultation from $355 per hour." });
}
