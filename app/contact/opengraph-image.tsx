import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Contact Debbie Motors";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "Contact", title: "Three ways to get in touch." });
}
