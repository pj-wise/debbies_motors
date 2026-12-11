import { Mail, MapPin, Phone } from "lucide-react";
import { ContactTabs } from "@/components/ContactTabs";
import { PageIntro } from "@/components/PageIntro";
import { SectionHeading } from "@/components/SectionHeading";
import { MaybeTodo } from "@/components/Todo";
import { CareersForm } from "@/components/forms/CareersForm";
import { InquiryForm } from "@/components/forms/InquiryForm";
import { ReferencesForm } from "@/components/forms/ReferencesForm";
import { pathways } from "@/content/contact";
import { site } from "@/content/site";
import { PageTransition } from "@/components/PageTransition";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Book a Ferrari Consultation in Beverly Hills",
  description:
    "Book a consultation with an independent Ferrari and exotic car specialist in Beverly Hills. Call (310) 600-5603 or send an inquiry. Careers and references also welcome.",
  path: "/contact",
});

export default function ContactPage() {
  const { workshop, mailing } = site;
  return (
    <PageTransition>
      <div>
        <PageIntro
          breadcrumbs={[{ name: "Contact", path: "/contact" }]}
          eyebrow="Contact"
          title="Three ways to get in touch."
          lead="Choose the pathway that fits: a general inquiry or consultation, a job application, or references for an applicant."
          meta={
            <ul className="space-y-1">
              <li>
                <a
                  href={site.phone.href}
                  className="flex min-h-11 items-center gap-3 text-ink hover:text-rosso"
                >
                  <Phone aria-hidden className="size-4 text-stone" strokeWidth={1.5} />
                  {site.phone.display}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${site.email}`}
                  className="flex min-h-11 items-center gap-3 text-ink hover:text-rosso"
                >
                  <Mail aria-hidden className="size-4 text-stone" strokeWidth={1.5} />
                  {site.email}
                </a>
              </li>
              <li className="pt-2 text-sm">
                Calls are forwarded to an assistant, who schedules a call-back. 24/7 voicemail is
                available.
              </li>
            </ul>
          }
        />

        <section aria-label="Contact forms" className="py-14 md:py-20">
          <div className="container-page">
            <ContactTabs
              pathways={pathways}
              panels={{
                inquiry: <InquiryForm />,
                careers: <CareersForm />,
                references: <ReferencesForm />,
              }}
            />
          </div>
        </section>

        <section aria-labelledby="locations-title" className="bg-paper py-section">
          <div className="container-page">
            <SectionHeading
              number="02"
              label="Locations"
              id="locations-title"
              title="Workshop and mailing address."
              intro="The workshop is in Beverly Hills and operates by appointment only. Post goes to the Gardena mailing address."
            />
            <div className="mt-12 grid gap-5 md:grid-cols-2">
              <article
                aria-labelledby="loc-workshop"
                className="reveal flex flex-col border border-rule bg-ivory p-6 sm:p-8"
              >
                <p className="label text-brass">Location 01 · Visits</p>
                <h3 id="loc-workshop" className="mt-3 text-h3 text-ink">
                  {workshop.label}, {workshop.locality}
                </h3>
                <dl className="mt-6 border-t border-rule text-[0.9375rem]">
                  {[
                    ["Address", <MaybeTodo key="a" value={workshop.streetAddress} />],
                    ["City", `${workshop.locality}, California`],
                    ["Access", workshop.note],
                    ["Mobile radius", site.serviceRadius],
                    ["Hours", <MaybeTodo key="h" value={site.hours} />],
                    ["Coordinates", "34.07° N, 118.40° W"],
                  ].map(([k, v]) => (
                    <div
                      key={String(k)}
                      className="grid grid-cols-[8.5rem_1fr] gap-4 border-b border-rule py-3"
                    >
                      <dt className="pt-0.5 label text-stone">{k}</dt>
                      <dd className="text-ink">{v}</dd>
                    </div>
                  ))}
                </dl>
              </article>

              <article
                aria-labelledby="loc-mailing"
                className="reveal flex flex-col border border-rule bg-ivory p-6 sm:p-8"
              >
                <p className="label text-brass">Location 02 · Post only</p>
                <h3 id="loc-mailing" className="mt-3 text-h3 text-ink">
                  Mailing operations, {mailing.locality}
                </h3>
                <address className="mt-6 flex gap-3 border-t border-rule pt-5 text-lead text-ink not-italic">
                  <MapPin
                    aria-hidden
                    className="mt-1.5 size-5 shrink-0 text-rosso"
                    strokeWidth={1.5}
                  />
                  <span>
                    {site.name}
                    <br />
                    {mailing.streetAddress}
                    <br />
                    {mailing.locality}, {mailing.region} {mailing.postalCode}
                  </span>
                </address>
                <p className="mt-auto pt-6 text-sm text-stone">
                  Mailing address only. Workshop visits are in Beverly Hills, by appointment.
                </p>
              </article>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
