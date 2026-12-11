import { ogSize, renderOgImage } from "@/lib/og";

export const alt = "Ferrari, Lamborghini and Bugatti specialist in Beverly Hills · Debbie Motors";
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({
    eyebrow: "Marques serviced",
    title: "Ferrari, Lamborghini and Bugatti, in Beverly Hills.",
  });
}
