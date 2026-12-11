import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { FAQAccordion } from "@/components/FAQAccordion";
import { PageIntro } from "@/components/PageIntro";
import { RateCard } from "@/components/RateCard";
import { SectionHeading } from "@/components/SectionHeading";
import { faq } from "@/content/faq";
import { rates, rateTerms } from "@/content/rates";
import { bookingCta, site } from "@/content/site";
import { PageTransition } from "@/components/PageTransition";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Rates & FAQ",
  description:
    "Consultation from $355/hour by appointment only; mechanical and technical assistance from $395/hour for registered customers. Payment methods, service area and how to get started.",
  path: "/rates",
});

export default function RatesPage() {
  const faqJsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faq.map((f) => ({
      "@type": "Question",
      name: f.question,
      acceptedAnswer: { "@type": "Answer", text: f.answer.join(" ") },
    })),
  };

  return (
    <PageTransition>
      <div>
        <PageIntro
          eyebrow="Rates & FAQ"
          title="Rates, terms and common questions."
          lead="Hourly rates, by appointment only. Estimates are charged as consultation services."
          meta={
            <p>
              Questions not answered here?{" "}
              <Link
                href="/contact#inquiry"
                className="-my-[13px] inline-block py-[13px] text-ink underline underline-offset-4 hover:text-rosso"
              >
                Send an inquiry
              </Link>{" "}
              or call{" "}
              <a
                href={site.phone.href}
                className="-my-[13px] inline-block py-[13px] whitespace-nowrap text-ink underline underline-offset-4 hover:text-rosso"
              >
                {site.phone.display}
              </a>
              .
            </p>
          }
        />

        {/* Rates */}
        <section aria-labelledby="rates-heading" className="py-section">
          <div className="container-page">
            <SectionHeading number="01" label="Rates" id="rates-heading" title="Hourly rates." />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              {rates.map((r) => (
                <RateCard key={r.id} rate={r} />
              ))}
            </div>

            {/* Terms as a spec-sheet table */}
            <div className="reveal mt-12">
              <table className="w-full border-collapse text-left text-[0.9375rem]">
                <caption className="pb-4 text-left label text-brass">Terms</caption>
                <tbody>
                  {rateTerms.map((t) => (
                    <tr key={t.term} className="border-t border-rule last:border-b">
                      <th
                        scope="row"
                        className="w-[38%] py-4 pr-4 align-top label font-semibold text-ink sm:w-1/4"
                      >
                        {t.term}
                      </th>
                      <td className="py-4 text-stone">{t.value}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section aria-labelledby="faq-heading" className="bg-paper py-section">
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-4">
              <SectionHeading
                number="02"
                label="FAQ"
                id="faq-heading"
                title="Frequently asked questions."
              />
              <ButtonLink href={bookingCta.href} className="mt-10 hidden lg:inline-flex">
                {bookingCta.label}
              </ButtonLink>
            </div>
            <div className="lg:col-span-8">
              <FAQAccordion items={faq} />
              <ButtonLink href={bookingCta.href} className="mt-10 w-full sm:w-auto lg:hidden">
                {bookingCta.label}
              </ButtonLink>
            </div>
          </div>
        </section>

        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(faqJsonLd).replace(/</g, "\\u003c") }}
        />
      </div>
    </PageTransition>
  );
}
