import { cn } from "@/lib/cn";

/**
 * Editorial ticker that slides horizontally *as the visitor scrolls* (scroll-linked,
 * never auto-playing, so it needs no pause control). Purely decorative: aria-hidden.
 */
export function ScrollStrip({ items, className }: { items: string[]; className?: string }) {
  const row = [...items, ...items];
  return (
    <div aria-hidden className={cn("overflow-hidden select-none", className)}>
      <div className="slide-x flex w-max items-center gap-10 py-7 whitespace-nowrap md:gap-14 md:py-9">
        {row.map((item, i) => (
          <span key={`${item}-${i}`} className="flex items-center gap-10 md:gap-14">
            <span className="font-display text-[2rem] leading-none italic md:text-[3rem]">
              {item}
            </span>
            <span className="size-2 rotate-45 bg-rosso" />
          </span>
        ))}
      </div>
    </div>
  );
}
