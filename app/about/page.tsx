import Image from "next/image";
import { ButtonLink } from "@/components/ButtonLink";
import { PageIntro } from "@/components/PageIntro";
import { SectionHeading } from "@/components/SectionHeading";
import { MaybeTodo } from "@/components/Todo";
import { about } from "@/content/about";
import { bookingCta, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import founderImage from "@/public/images/founder-at-work.webp";
import { PageTransition } from "@/components/PageTransition";
import sketchImage from "@/public/images/engine-sketch.webp";

export const metadata = pageMetadata({
  title: "About Our Beverly Hills Exotic Car Workshop",
  description:
    "Raised in a family of craftsmen, mechanics and blacksmiths, restoring Italian super sport cars in the US since 2010, and founder of Debbie Motors in Beverly Hills in 2016.",
  path: "/about",
});

export default function AboutPage() {
  const [first, ...rest] = about.story;
  return (
    <PageTransition>
      <div>
        <PageIntro
          breadcrumbs={[{ name: "About", path: "/about" }]}
          eyebrow="About · Heritage"
          title={
            <>
              Passion and <em className="italic">heritage</em>.
            </>
          }
          lead="A mechanic's training that began long before the career did: in a family workshop, among craftsmen, mechanics and blacksmiths."
          meta={
            <dl className="space-y-4">
              <div>
                <dt className="label">Founder</dt>
                <dd className="mt-1 text-ink">
                  <MaybeTodo value={site.founderName} />
                </dd>
              </div>
              <div>
                <dt className="label">Established</dt>
                <dd className="mt-1 text-ink">{site.foundingYear}, Beverly Hills, California</dd>
              </div>
            </dl>
          }
        />

        {/* Editorial spread */}
        <section aria-label="The founder's story" className="py-section">
          <div className="container-page grid gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="lg:sticky lg:top-28 lg:col-span-5 lg:self-start">
              <div className="wipe overflow-hidden bg-paper p-6 sm:p-10">
                <Image
                  src={founderImage}
                  loading="eager"
                  fetchPriority="high"
                  alt="The founder rebuilding a cylinder head at the bench, valve springs laid out alongside"
                  placeholder="blur"
                  quality={75}
                  sizes="(min-width: 1024px) 36vw, (min-width: 640px) 80vw, 100vw"
                  className="h-auto w-full mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-3 flex justify-between label text-stone">
                <span>Cylinder head, at the bench</span>
                <span className="tabular-nums">Fig. 01</span>
              </figcaption>
            </figure>

            <article className="lg:col-span-7">
              <p className="label text-brass">{about.kicker}</p>
              <div className="mt-6 space-y-6 text-[1.0625rem] leading-[1.8] text-ink md:text-lead">
                <p className="drop-cap">{first}</p>
                <blockquote className="reveal my-10 border-y border-rule py-8">
                  <p className="font-display text-[1.75rem] leading-snug text-ink italic md:text-[2.125rem]">
                    “{about.pullQuote}”
                  </p>
                </blockquote>
                {rest.map((p) => (
                  <p key={p}>{p}</p>
                ))}
              </div>
            </article>
          </div>
        </section>

        {/* Timeline */}
        <section aria-labelledby="timeline-title" className="bg-paper py-section">
          <div className="container-page">
            <SectionHeading
              number="01"
              label="Timeline"
              id="timeline-title"
              title="From the family workshop to Beverly Hills."
            />
            <ol className="relative mt-12 grid md:grid-cols-3">
              <span aria-hidden className="rule-draw absolute inset-x-0 top-0 h-px bg-ink/80" />
              {about.timeline.map((t, i) => (
                <li
                  key={t.year}
                  className="reveal relative border-b border-rule py-8 md:border-b-0 md:px-8 md:not-first:border-l md:first:pl-0"
                >
                  <span
                    aria-hidden
                    className={`pop absolute -top-[5px] left-0 size-2.5 bg-rosso ${i === 0 ? "" : "md:left-8"}`}
                  />
                  <p className="font-display text-[2.75rem] leading-none text-ink tabular-nums">
                    {t.year}
                  </p>
                  <h3 className="mt-4 text-[1.375rem] text-ink">{t.title}</h3>
                  <p className="mt-2 max-w-[36ch] text-stone">{t.body}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* CTA */}
        <section aria-labelledby="about-cta" className="relative overflow-hidden py-section">
          <Image
            src={sketchImage}
            alt=""
            aria-hidden
            sizes="(min-width: 1024px) 40vw, 80vw"
            quality={60}
            className="drift pointer-events-none absolute top-1/2 right-[-12%] w-[80%] max-w-[40rem] -translate-y-1/2 opacity-[0.14] mix-blend-multiply select-none lg:right-0 lg:w-[40%]"
          />
          <div className="relative container-page max-w-[76rem]">
            <div className="reveal max-w-[38rem]">
              <h2 id="about-cta" className="text-h2 text-ink">
                A personal relationship with the customer, and the car.
              </h2>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <ButtonLink href={bookingCta.href}>{bookingCta.label}</ButtonLink>
                <ButtonLink href="/services" variant="outline">
                  View services
                </ButtonLink>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
