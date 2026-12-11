import { ButtonLink } from "@/components/ButtonLink";
import { FAQAccordion } from "@/components/FAQAccordion";
import { JsonLd } from "@/components/JsonLd";
import { PageIntro } from "@/components/PageIntro";
import { PageTransition } from "@/components/PageTransition";
import { RadiusMap } from "@/components/RadiusMap";
import { SectionHeading } from "@/components/SectionHeading";
import { areasOnRequest, serviceRadiusMiles } from "@/content/areas";
import { marques } from "@/content/marques";
import { bookingCta, site } from "@/content/site";
import { areasByDistance } from "@/lib/geo";
import { faqSchema } from "@/lib/jsonld";
import { pageMetadata } from "@/lib/metadata";
import Link from "next/link";

export const metadata = pageMetadata({
  title: "Exotic Car Service Area: Beverly Hills & West LA",
  description:
    "Mobile Ferrari and exotic car service within 15 miles of Beverly Hills: Bel Air, Holmby Hills, West Hollywood, Brentwood, Santa Monica and the Hollywood Hills.",
  path: "/service-area",
});

const areaFaqs = [
  {
    question: "Which areas do you cover for mobile service?",
    answer: `Mobile assistance normally covers ${serviceRadiusMiles} miles around Beverly Hills, including ${areasByDistance
      .slice(0, 8)
      .map((a) => a.name)
      .join(", ")} and more.`,
  },
  {
    question: "Can you work outside the 15-mile radius?",
    answer: `Please get in touch about other locations, such as ${areasOnRequest.join(", ")}.`,
  },
  {
    question: "Where is the workshop?",
    answer:
      "The workshop is in Beverly Hills and operates by appointment only. Mail goes to the Gardena mailing address, 1420 Rosecrans Ave, Unit 400, Gardena, CA 90249.",
  },
];

export default function ServiceAreaPage() {
  return (
    <PageTransition>
      <div>
        <PageIntro
          breadcrumbs={[{ name: "Service area", path: "/service-area" }]}
          eyebrow="Service area · Beverly Hills & West Los Angeles"
          title="An exotic car specialist, 15 miles from Beverly Hills."
          lead="The workshop is in Beverly Hills, by appointment only. Mobile assistance, complete car service and road and event support reach across the Westside, the Hills and the Valley."
        >
          <div className="mt-9">
            <ButtonLink href={bookingCta.href} arrow>
              {bookingCta.label}
            </ButtonLink>
          </div>
        </PageIntro>

        <section aria-labelledby="radius-title" className="py-section">
          <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:col-span-7">
              <div className="border border-rule bg-paper p-4 sm:p-8">
                <RadiusMap />
              </div>
              <figcaption className="mt-3 flex justify-between label text-stone">
                <span>Mobile radius · true bearings, distance not to scale</span>
                <span className="tabular-nums">Fig. 02</span>
              </figcaption>
            </figure>
            <div className="lg:col-span-5">
              <SectionHeading
                number="01"
                label="Neighbourhoods"
                id="radius-title"
                title={`Within ${serviceRadiusMiles} miles.`}
              />
              <ul className="mt-8 grid grid-cols-1 border-t border-rule text-[0.9375rem] sm:grid-cols-2 sm:gap-x-8">
                {areasByDistance.map((a) => (
                  <li
                    key={a.name}
                    className="flex min-h-11 items-center justify-between gap-3 border-b border-rule py-2"
                  >
                    <span className="text-ink">{a.name}</span>
                    <span className="text-xs text-stone tabular-nums">
                      ≈ {Math.max(1, Math.round(a.miles))} mi
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-sm text-stone">
                Beyond the radius ({areasOnRequest.join(", ")}): on request.
              </p>
            </div>
          </div>
        </section>

        <section aria-labelledby="area-marques" className="bg-paper py-section">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                number="02"
                label="Marques"
                id="area-marques"
                title="Ferrari, Lamborghini and Bugatti owners across Los Angeles."
              />
            </div>
            <ul className="grid content-start gap-3 lg:col-span-7 lg:pt-14">
              {marques.map((m) => (
                <li key={m.id}>
                  <Link
                    href={m.href}
                    className="group flex min-h-14 items-center justify-between border-b border-rule py-3 font-display text-[1.5rem] text-ink"
                  >
                    {m.name} specialist in Beverly Hills
                    <span className="label text-stone transition-colors group-hover:text-rosso">
                      View
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section aria-labelledby="area-faq" className="py-section">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading number="03" label="FAQ" id="area-faq" title="Location questions." />
              <p className="mt-6 text-sm text-stone">
                Call{" "}
                <a
                  href={site.phone.href}
                  className="-my-[13px] inline-block py-[13px] text-ink underline underline-offset-4"
                >
                  {site.phone.display}
                </a>
              </p>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion
                items={areaFaqs.map((f, i) => ({
                  id: `area-${i + 1}`,
                  question: f.question,
                  answer: [f.answer],
                }))}
              />
            </div>
          </div>
        </section>
        <JsonLd data={faqSchema(areaFaqs)} />
      </div>
    </PageTransition>
  );
}
