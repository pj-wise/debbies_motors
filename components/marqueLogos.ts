import type { StaticImageData } from "next/image";
import type { MarqueId } from "@/content/marques";
import ferrari from "@/public/images/marque-ferrari.png";
import lamborghini from "@/public/images/marque-lamborghini.png";
import bugatti from "@/public/images/marque-bugatti.png";

export const marqueLogos: Record<MarqueId, StaticImageData> = { ferrari, lamborghini, bugatti };
