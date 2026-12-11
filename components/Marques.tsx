import Image from "next/image";
import Link from "next/link";
import { marqueLogos } from "@/components/marqueLogos";
import { marqueDisclaimer, marques } from "@/content/marques";

/** "Marques serviced" band: small monochrome badges linking to each marque page. */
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
          <Link
            href="/marques"
            className="-my-3 mt-1 inline-block py-3 label text-stone underline-offset-4 hover:text-ink hover:underline"
          >
            All marques
          </Link>
        </div>
        <ul className="flex items-end justify-between gap-6 sm:justify-start sm:gap-14 md:col-span-5">
          {marques.map((m, i) => (
            <li key={m.id} className="reveal" style={{ animationRangeEnd: `cover ${18 + i * 5}%` }}>
              <Link
                href={m.href}
                className="group flex flex-col items-center gap-3"
                aria-label={`${m.name} specialist`}
              >
                <Image
                  src={marqueLogos[m.id]}
                  alt=""
                  sizes="96px"
                  className="h-12 w-auto opacity-85 transition-opacity duration-300 group-hover:opacity-100 md:h-14"
                />
                <span className="label text-stone transition-colors group-hover:text-rosso">
                  {m.name}
                </span>
              </Link>
            </li>
          ))}
        </ul>
        <p className="text-xs leading-relaxed text-stone md:col-span-4">{marqueDisclaimer}</p>
      </div>
    </section>
  );
}
