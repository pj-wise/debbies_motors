import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Debbie Motors: specialist care for exotic Italian automobiles, Beverly Hills";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Exotic Italian automobile specialist",
    title: "Specialist care for exotic Italian automobiles.",
  });
}
