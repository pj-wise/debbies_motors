import { getMarque } from "@/content/marques";
import { ogSize, renderOgImage } from "@/lib/og";

const marque = getMarque("lamborghini");

export const alt = `${marque.name} specialist in Beverly Hills · Debbie Motors`;
export const size = ogSize;
export const contentType = "image/png";

export default function Image() {
  return renderOgImage({ eyebrow: marque.eyebrow, title: marque.h1 });
}
