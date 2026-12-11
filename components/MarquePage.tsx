import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { PageTransition } from "@/components/PageTransition";
import { PillarIcon } from "@/components/PillarIcon";
import { RateCard } from "@/components/RateCard";
import { SectionHeading } from "@/components/SectionHeading";
import { marqueLogos } from "@/components/marqueLogos";
import { marqueDisclaimer, marques, type Marque } from "@/content/marques";
import { rates } from "@/content/rates";
import { servicePillars, type PillarIcon as PillarIconName } from "@/content/services";
import { bookingCta, site } from "@/content/site";
import { faqSchema, marqueServiceSchema } from "@/lib/jsonld";

/** Shared template for each marque landing page (/marques/ferrari etc.). */
export function MarquePage({ marque: m }: { marque: Marque }) {
  const iconFor = (pillar: string) =>
    (servicePillars.find((p) => p.id === pillar)?.icon ?? "diagnostics") as PillarIconName;
  const others = marques.filter((o) => o.id !== m.id);

  return (
    <PageTransition>
      <div>
        <PageIntro
          breadcrumbs={[
            { name: "Marques", path: "/marques" },
            { name: m.name, path: m.href },
          ]}
          eyebrow={m.eyebrow}
          title={m.h1}
          lead={m.lead}
          meta={
            <div className="flex items-center gap-6">
              <Image
                src={marqueLogos[m.id]}
                alt={`${m.name} logo`}
                sizes="120px"
                className="h-16 w-auto shrink-0 md:h-20"
              />
              <dl className="space-y-2">
                <div>
                  <dt className="label">Independent since</dt>
                  <dd className="text-ink">{site.foundingYear}, Beverly Hills</dd>
                </div>
                <div>
                  <dt className="label">Mobile radius</dt>
                  <dd className="text-ink">{site.serviceRadius}</dd>
                </div>
              </dl>
            </div>
          }
        >
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <ButtonLink href={bookingCta.href} arrow>
              {bookingCta.label}
            </ButtonLink>
            <ButtonLink href="/service-area" variant="outline">
              Service area
            </ButtonLink>
          </div>
        </PageIntro>

        {/* 01 Approach */}
        <section aria-labelledby="approach-title" className="py-section">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                number="01"
                label="Approach"
                id="approach-title"
                title={`Understanding the ${m.name} before the work begins.`}
              />
            </div>
            <div className="space-y-6 text-[1.0625rem] leading-[1.8] text-ink lg:col-span-7 lg:pt-14">
              {m.body.map((p, i) => (
                <p key={p} className={i === 0 ? "drop-cap" : undefined}>
                  {p}
                </p>
              ))}
            </div>
          </div>
        </section>

        {/* 02 Services */}
        <section aria-labelledby="focus-title" className="bg-paper py-section">
          <div className="container-page">
            <SectionHeading
              number="02"
              label="Services"
              id="focus-title"
              title={`Services for ${m.name} owners.`}
            />
            <ul className="mt-12 grid gap-px border border-rule bg-rule md:grid-cols-2">
              {m.focus.map((f) => (
                <li key={f.title} className="reveal bg-paper">
                  <Link
                    href={`/services#${f.pillar}`}
                    className="group flex h-full gap-5 p-6 transition-colors hover:bg-ivory sm:p-8"
                  >
                    <span className="flex size-12 shrink-0 items-center justify-center border border-rule bg-ivory text-ink transition-colors duration-300 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory">
                      <PillarIcon name={iconFor(f.pillar)} className="size-6" />
                    </span>
                    <div className="flex-1">
                      <div className="flex items-start justify-between gap-4">
                        <h3 className="text-h3 text-ink">{f.title}</h3>
                        <ArrowUpRight
                          aria-hidden
                          strokeWidth={1.25}
                          className="mt-1 size-5 shrink-0 text-stone transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rosso"
                        />
                      </div>
                      <p className="mt-2 text-stone">{f.text}</p>
                    </div>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        {/* 03 Rates */}
        <section
          aria-labelledby="m-rates-title"
          className="on-dark bg-charcoal py-section text-ivory"
        >
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                tone="dark"
                number="03"
                label="Rates"
                id="m-rates-title"
                title="Clear hourly rates, by appointment."
                intro="Estimates are charged as consultation services. New customers complete a short registration first."
              />
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {rates.map((r) => (
                <RateCard key={r.id} rate={r} tone="dark" />
              ))}
            </div>
          </div>
        </section>

        {/* 04 FAQ */}
        <section aria-labelledby="m-faq-title" className="py-section">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                number="04"
                label="FAQ"
                id="m-faq-title"
                title={`${m.name} questions.`}
              />
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion
                items={m.faqs.map((f, i) => ({
                  id: `${m.id}-faq-${i + 1}`,
                  question: f.question,
                  answer: [f.answer],
                }))}
              />
            </div>
          </div>
        </section>

        {/* Other marques + notice */}
        <section aria-labelledby="other-marques" className="border-t border-rule bg-paper py-14">
          <div className="container-page grid gap-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <h2 id="other-marques" className="font-sans label text-brass">
                Also serviced
              </h2>
              <ul className="mt-4 flex flex-wrap gap-3">
                {others.map((o) => (
                  <li key={o.id}>
                    <Link
                      href={o.href}
                      className="flex min-h-14 items-center gap-3 border border-rule bg-ivory px-4 transition-colors hover:border-ink"
                    >
                      <Image src={marqueLogos[o.id]} alt="" sizes="48px" className="h-8 w-auto" />
                      <span className="font-display text-[1.25rem]">{o.name} specialist</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
            <p className="self-end text-xs leading-relaxed text-stone md:col-span-6 md:col-start-7">
              {marqueDisclaimer}
            </p>
          </div>
        </section>

        <JsonLd data={[marqueServiceSchema(m), faqSchema(m.faqs)]} />
      </div>
    </PageTransition>
  );
}
