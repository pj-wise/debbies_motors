import { PillarIcon } from "@/components/PillarIcon";
import type { ServicePillar as Pillar } from "@/content/services";

/** One service pillar on the Services page: icon, number, title, description, capabilities. */
export function ServicePillar({ pillar }: { pillar: Pillar }) {
  return (
    <article
      id={pillar.id}
      aria-labelledby={`${pillar.id}-title`}
      className="reveal grid scroll-mt-36 gap-6 border-t border-rule py-12 md:grid-cols-12 md:gap-10 md:py-16 lg:scroll-mt-24"
    >
      <div className="flex items-start gap-5 md:col-span-5 md:flex-col md:gap-6">
        <span className="flex size-16 shrink-0 items-center justify-center border border-rule bg-paper text-ink md:size-20">
          <PillarIcon name={pillar.icon} className="size-8 md:size-9" />
        </span>
        <div>
          <p className="label text-brass tabular-nums">
            <span aria-hidden>{pillar.number} / </span>
            <span className="sr-only">Pillar {pillar.number}: </span>
            Service pillar
          </p>
          <h2 id={`${pillar.id}-title`} className="mt-2 text-h3 text-ink md:text-[2.25rem]">
            {pillar.title}
          </h2>
        </div>
      </div>

      <div className="md:col-span-7">
        <p className="max-w-[56ch] text-lead text-stone">{pillar.description}</p>
        <h3 className="mt-8 font-sans label text-ink">Capabilities</h3>
        <ul className="mt-3 grid border-t border-rule sm:grid-cols-2 sm:gap-x-8">
          {pillar.capabilities.map((c) => (
            <li
              key={c.name}
              className="flex min-h-12 items-center gap-3 border-b border-rule py-2.5 text-[0.9375rem] text-ink"
            >
              <span aria-hidden className="size-1.5 shrink-0 bg-rosso" />
              {c.name}
            </li>
          ))}
        </ul>
      </div>
    </article>
  );
}
