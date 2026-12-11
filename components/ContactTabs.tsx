"use client";

import { BriefcaseBusiness, MessageSquare, Users } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent, type ReactNode } from "react";
import type { Pathway, PathwayId } from "@/content/contact";
import { cn } from "@/lib/cn";

const icons: Record<PathwayId, typeof MessageSquare> = {
  inquiry: MessageSquare,
  careers: BriefcaseBusiness,
  references: Users,
};

/**
 * WAI-ARIA tabs (automatic activation) for the three contact pathways.
 * The active tab is mirrored to the URL hash (#inquiry, #careers, #references)
 * so the header CTA and other links can deep-link to a specific form.
 */
export function ContactTabs({
  pathways,
  panels,
}: {
  pathways: Pathway[];
  panels: Record<PathwayId, ReactNode>;
}) {
  const [active, setActive] = useState<PathwayId>(pathways[0].id);
  const tabRefs = useRef<Record<string, HTMLButtonElement | null>>({});
  const root = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const fromHash = () => {
      const id = window.location.hash.slice(1) as PathwayId;
      if (pathways.some((p) => p.id === id)) {
        setActive(id);
        root.current?.scrollIntoView({ block: "start" });
      }
    };
    fromHash();
    window.addEventListener("hashchange", fromHash);
    return () => window.removeEventListener("hashchange", fromHash);
  }, [pathways]);

  const select = (id: PathwayId, focus = false) => {
    setActive(id);
    history.replaceState(null, "", `#${id}`);
    if (focus) tabRefs.current[id]?.focus();
  };

  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, index: number) => {
    const last = pathways.length - 1;
    const map: Record<string, number> = {
      ArrowRight: index === last ? 0 : index + 1,
      ArrowDown: index === last ? 0 : index + 1,
      ArrowLeft: index === 0 ? last : index - 1,
      ArrowUp: index === 0 ? last : index - 1,
      Home: 0,
      End: last,
    };
    if (e.key in map) {
      e.preventDefault();
      select(pathways[map[e.key]].id, true);
    }
  };

  return (
    <div ref={root} className="scroll-mt-28">
      <div
        role="tablist"
        aria-label="Choose how to get in touch"
        aria-orientation="horizontal"
        className="grid grid-cols-1 border border-rule sm:grid-cols-3"
      >
        {pathways.map((p, i) => {
          const Icon = icons[p.id];
          const selected = active === p.id;
          return (
            <button
              key={p.id}
              ref={(el) => {
                tabRefs.current[p.id] = el;
              }}
              id={`tab-${p.id}`}
              role="tab"
              type="button"
              aria-selected={selected}
              aria-controls={`panel-${p.id}`}
              tabIndex={selected ? 0 : -1}
              onClick={() => select(p.id)}
              onKeyDown={(e) => onKeyDown(e, i)}
              className={cn(
                "relative flex min-h-16 items-center gap-4 px-5 py-4 text-left transition-colors",
                "border-rule not-last:border-b sm:not-last:border-r sm:not-last:border-b-0",
                selected ? "bg-charcoal text-ivory" : "bg-ivory text-ink hover:bg-paper",
              )}
            >
              <span
                aria-hidden
                className={cn("label tabular-nums", selected ? "text-brass-light" : "text-brass")}
              >
                {p.number}
              </span>
              <span className="flex-1">
                <span className="block font-display text-[1.375rem] leading-tight">{p.tab}</span>
              </span>
              <Icon
                aria-hidden
                strokeWidth={1.25}
                className={cn("size-5", selected ? "text-ivory" : "text-stone")}
              />
              {selected ? (
                <span aria-hidden className="absolute inset-x-0 bottom-0 h-0.5 bg-rosso" />
              ) : null}
            </button>
          );
        })}
      </div>

      {pathways.map((p) => (
        <div
          key={p.id}
          id={`panel-${p.id}`}
          role="tabpanel"
          aria-labelledby={`tab-${p.id}`}
          hidden={active !== p.id}
          tabIndex={0}
          className="border-x border-b border-rule bg-ivory focus-visible:outline-offset-[-2px]"
        >
          <div className="grid gap-10 p-5 sm:p-8 lg:grid-cols-12 lg:gap-12 lg:p-12">
            <div className="lg:col-span-4">
              <h2 className="text-h3 text-ink">{p.title}</h2>
              <p className="mt-4 text-stone">{p.intro}</p>
              <ol className="mt-6 border-t border-rule text-sm">
                {p.steps.map((s, i) => (
                  <li key={s} className="flex gap-4 border-b border-rule py-3">
                    <span className="pt-0.5 label text-brass tabular-nums" aria-hidden>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span className="text-ink">{s}</span>
                  </li>
                ))}
              </ol>
            </div>
            <div className="lg:col-span-8">{panels[p.id]}</div>
          </div>
        </div>
      ))}
    </div>
  );
}
