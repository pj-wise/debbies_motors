import { MarquePage } from "@/components/MarquePage";
import { getMarque } from "@/content/marques";
import { pageMetadata } from "@/lib/metadata";

const marque = getMarque("lamborghini");

export const metadata = pageMetadata({
  title: marque.metaTitle,
  description: marque.metaDescription,
  path: marque.href,
});

export default function Page() {
  return <MarquePage marque={marque} />;
}
