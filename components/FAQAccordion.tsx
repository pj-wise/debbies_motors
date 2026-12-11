import { Plus } from "lucide-react";
import type { FaqItem } from "@/content/faq";

/**
 * Accessible accordion built on native <details>/<summary>: keyboard and
 * screen-reader support for free, works without JavaScript, and animates
 * height via ::details-content where supported (see globals.css).
 */
export function FAQAccordion({ items }: { items: FaqItem[] }) {
  return (
    <div className="border-t border-rule">
      {items.map((item, i) => (
        <details key={item.id} id={item.id} className="accordion group border-b border-rule">
          <summary className="flex min-h-14 cursor-pointer items-start gap-4 py-5 text-left transition-colors hover:text-rosso md:gap-8">
            <span className="mt-1.5 w-7 shrink-0 label text-brass tabular-nums" aria-hidden>
              {String(i + 1).padStart(2, "0")}
            </span>
            <span className="flex-1 font-display text-[1.375rem] leading-snug md:text-h3">
              {item.question}
            </span>
            <Plus
              aria-hidden
              strokeWidth={1.25}
              className="mt-1 size-6 shrink-0 text-rosso transition-transform duration-300 group-open:rotate-45"
            />
          </summary>
          <div className="pr-10 pb-7 pl-11 md:pl-[3.75rem]">
            {item.answer.map((p) => (
              <p key={p} className="max-w-[62ch] text-stone">
                {p}
              </p>
            ))}
          </div>
        </details>
      ))}
    </div>
  );
}
