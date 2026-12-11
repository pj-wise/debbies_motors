import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "About Debbie Motors";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: "About · Heritage", title: "Passion and heritage." });
}
