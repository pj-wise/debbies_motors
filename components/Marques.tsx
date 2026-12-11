import Image, { type StaticImageData } from "next/image";
import { marqueDisclaimer, marques } from "@/content/marques";
import ferrari from "@/public/images/marque-ferrari.png";
import lamborghini from "@/public/images/marque-lamborghini.png";
import bugatti from "@/public/images/marque-bugatti.png";

const logos: Record<(typeof marques)[number]["id"], StaticImageData> = {
  ferrari,
  lamborghini,
  bugatti,
};

/** "Marques serviced" band: small monochrome badges, named, with a non-affiliation notice. */
export function Marques() {
  return (
    <section aria-labelledby="marques-title" className="border-y border-rule">
      <div className="container-page grid items-center gap-8 py-10 md:grid-cols-12 md:gap-10 md:py-12">
        <div className="md:col-span-3">
          <h2 id="marques-title" className="font-sans label text-brass">
            Marques serviced
          </h2>
          <p className="mt-2 font-display text-[1.375rem] leading-snug text-ink italic">
            Exotic Italian, and beyond.
          </p>
        </div>
        <ul className="flex items-end justify-between gap-6 sm:justify-start sm:gap-14 md:col-span-5">
          {marques.map((m, i) => (
            <li
              key={m.id}
              className="reveal flex flex-col items-center gap-3"
              style={{ animationRangeEnd: `cover ${18 + i * 5}%` }}
            >
              <Image
                src={logos[m.id]}
                alt={`${m.name} logo`}
                sizes="96px"
                className="h-12 w-auto opacity-85 transition-opacity duration-300 hover:opacity-100 md:h-14"
              />
              <span className="label text-stone">{m.name}</span>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-stone md:col-span-4">{marqueDisclaimer}</p>
      </div>
    </section>
  );
}
