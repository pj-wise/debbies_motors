import { CircuitBoard, ClipboardCheck, Cable, Hammer, Truck, type LucideProps } from "lucide-react";
import type { PillarIcon as PillarIconName } from "@/content/services";

const icons = {
  diagnostics: CircuitBoard,
  vintage: Cable,
  restoration: Hammer,
  acquisition: ClipboardCheck,
  mobile: Truck,
} satisfies Record<PillarIconName, React.ComponentType<LucideProps>>;

/** Consistent 1.25-stroke Lucide line icon for each service pillar. */
export function PillarIcon({ name, className }: { name: PillarIconName; className?: string }) {
  const Icon = icons[name];
  return <Icon aria-hidden strokeWidth={1.25} className={className} />;
}
