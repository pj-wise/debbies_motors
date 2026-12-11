import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { PageIntro } from "@/components/PageIntro";
import { PageTransition } from "@/components/PageTransition";
import { marqueLogos } from "@/components/marqueLogos";
import { marqueDisclaimer, marques } from "@/content/marques";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Ferrari, Lamborghini & Bugatti Specialist, Beverly Hills",
  description:
    "Independent specialist for Ferrari, Lamborghini and Bugatti owners in Beverly Hills and Los Angeles: diagnostics, restoration, pre-purchase inspection and mobile service.",
  path: "/marques",
});

export default function MarquesPage() {
  return (
    <PageTransition>
      <div>
        <PageIntro
          breadcrumbs={[{ name: "Marques", path: "/marques" }]}
          eyebrow="Marques serviced"
          title="Ferrari, Lamborghini and Bugatti, in Beverly Hills."
          lead="An independent specialist for exotic automobiles. Choose a marque for the services, rates and answers that matter to its owners."
        />
        <section aria-label="Marques" className="py-section">
          <div className="container-page">
            <ul className="grid gap-px border border-rule bg-rule md:grid-cols-3">
              {marques.map((m, i) => (
                <li key={m.id} className="bg-ivory">
                  <Link
                    href={m.href}
                    className="group flex h-full flex-col p-8 transition-colors hover:bg-paper sm:p-10"
                  >
                    <span className="flex items-start justify-between">
                      <span className="label text-brass tabular-nums">
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <ArrowUpRight
                        aria-hidden
                        strokeWidth={1.25}
                        className="size-6 text-stone transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rosso"
                      />
                    </span>
                    <Image
                      src={marqueLogos[m.id]}
                      alt={`${m.name} logo`}
                      sizes="160px"
                      className="mt-10 h-24 w-auto self-start transition-transform duration-500 ease-out-expo group-hover:scale-105"
                    />
                    <h2 className="mt-10 text-h3 text-ink">{m.name} specialist</h2>
                    <p className="mt-3 text-stone">{m.lead}</p>
                  </Link>
                </li>
              ))}
            </ul>
            <p className="mt-10 max-w-[80ch] text-xs leading-relaxed text-stone">
              {marqueDisclaimer}
            </p>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
