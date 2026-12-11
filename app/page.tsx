import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { ButtonLink } from "@/components/ButtonLink";
import { PillarIcon } from "@/components/PillarIcon";
import { Marques } from "@/components/Marques";
import { PageTransition } from "@/components/PageTransition";
import { RateCard } from "@/components/RateCard";
import { ScrollStrip } from "@/components/ScrollStrip";
import { SectionHeading } from "@/components/SectionHeading";
import { about } from "@/content/about";
import { rates } from "@/content/rates";
import { servicePillars } from "@/content/services";
import { bookingCta, site } from "@/content/site";
import { pageMetadata } from "@/lib/metadata";
import heroImage from "@/public/images/hero-engine-bay.webp";
import founderImage from "@/public/images/founder-at-work.webp";
import sketchImage from "@/public/images/engine-sketch.webp";

export const metadata = pageMetadata({
  description: site.description,
  path: "/",
});

export default function HomePage() {
  return (
    <PageTransition>
      <div>
        {/* ───────────── Hero ───────────── */}
        <section
          aria-labelledby="hero-title"
          className="on-dark relative isolate overflow-hidden bg-charcoal text-ivory"
        >
          <div className="relative aspect-[16/9] w-full overflow-hidden sm:aspect-[21/9] lg:absolute lg:inset-y-0 lg:right-0 lg:aspect-auto lg:w-[62%]">
            <div className="parallax absolute inset-0">
              <div className="load-settle absolute inset-0">
                <Image
                  src={heroImage}
                  alt="Engine bay of an Italian V8 with blue cam covers and a blue strut brace"
                  fill
                  preload
                  fetchPriority="high"
                  quality={60}
                  placeholder="blur"
                  sizes="(min-width: 1024px) 62vw, 100vw"
                  className="object-cover object-[60%_50%]"
                />
              </div>
            </div>
            {/* Scrims: solid charcoal behind all text, never text over raw photo. */}
            <div
              aria-hidden
              className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/10 to-transparent lg:bg-gradient-to-r lg:from-charcoal lg:via-charcoal/75 lg:via-35% lg:to-charcoal/5"
            />
          </div>

          <div className="relative z-10 container-page pt-2 pb-14 lg:flex lg:min-h-[min(44rem,calc(100dvh-var(--spacing-header)))] lg:flex-col lg:justify-center lg:py-24">
            <div className="lg:max-w-[34rem] xl:max-w-[38rem]">
              <p
                className="load-fade flex flex-wrap items-center gap-x-3 gap-y-1 label text-brass-light"
                style={{ "--i": 0 } as React.CSSProperties}
              >
                <span>Est. {site.foundingYear}</span>
                <span aria-hidden className="load-rule h-px w-10 bg-rosso" />
                <span>Beverly Hills, California</span>
              </p>
              <h1 id="hero-title" className="mt-6 text-display text-ivory">
                <span className="mask-line load-line" style={{ "--i": 1 } as React.CSSProperties}>
                  <span>Specialist care</span>
                </span>{" "}
                <span className="mask-line load-line" style={{ "--i": 2 } as React.CSSProperties}>
                  <span>
                    for <em className="font-medium italic">exotic Italian</em>
                  </span>
                </span>{" "}
                <span className="mask-line load-line" style={{ "--i": 3 } as React.CSSProperties}>
                  <span>automobiles.</span>
                </span>
              </h1>
              <p
                className="load-fade mt-6 max-w-[46ch] text-lead text-ivory-muted"
                style={{ "--i": 5 } as React.CSSProperties}
              >
                An independent Beverly Hills specialist for{" "}
                <Link
                  href="/marques/ferrari"
                  className="text-ivory underline decoration-brass-light/60 underline-offset-4 hover:decoration-ivory"
                >
                  Ferrari
                </Link>
                ,{" "}
                <Link
                  href="/marques/lamborghini"
                  className="text-ivory underline decoration-brass-light/60 underline-offset-4 hover:decoration-ivory"
                >
                  Lamborghini
                </Link>{" "}
                and other exotic Italian cars: restoration, custom modification and advanced
                diagnostics, by appointment.
              </p>
              <div
                className="load-fade mt-9 flex flex-col gap-3 sm:flex-row"
                style={{ "--i": 6 } as React.CSSProperties}
              >
                <ButtonLink href={bookingCta.href} arrow>
                  {bookingCta.label}
                </ButtonLink>
                <ButtonLink href="/services" variant="outline-light">
                  View services
                </ButtonLink>
              </div>
            </div>
          </div>

          {/* Spec strip */}
          <div className="relative z-10 border-t border-charcoal-rule bg-charcoal">
            <dl className="container-page grid grid-cols-2 text-sm md:grid-cols-4">
              {[
                ["Consultation", "From $355 / hour"],
                ["Mechanical", "From $395 / hour"],
                ["Mobile radius", "15 mi · Beverly Hills"],
                ["Coordinates", "34.07° N · 118.40° W"],
              ].map(([k, v], i) => (
                <div
                  key={k}
                  style={{ "--i": 7 + i } as React.CSSProperties}
                  className={`load-fade border-charcoal-rule py-5 ${i % 2 === 0 ? "pr-4" : "border-l pl-4 md:pl-6"} ${i >= 2 ? "border-t md:border-t-0" : ""} ${i === 2 ? "md:border-l md:pl-6" : ""}`}
                >
                  <dt className="label text-brass-light">{k}</dt>
                  <dd className="mt-1 text-ivory tabular-nums">{v}</dd>
                </div>
              ))}
            </dl>
          </div>
        </section>

        {/* ───────────── 01 Heritage teaser ───────────── */}
        <section aria-labelledby="heritage-title" className="overflow-x-clip py-section">
          <div className="container-page grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
            <figure className="relative isolate lg:col-span-5">
              <span
                aria-hidden
                className="drift pointer-events-none absolute -top-[0.5em] -right-[0.06em] z-10 font-display text-[clamp(5rem,17vw,9.5rem)] leading-none text-transparent italic select-none [-webkit-text-stroke:1px_var(--color-brass)]"
              >
                {site.foundingYear}
              </span>
              <div className="wipe relative overflow-hidden bg-paper p-6 sm:p-10">
                <Image
                  src={founderImage}
                  alt="The founder rebuilding a cylinder head at the bench, valve springs laid out alongside"
                  placeholder="blur"
                  quality={75}
                  sizes="(min-width: 1024px) 36vw, (min-width: 640px) 80vw, 100vw"
                  className="h-auto w-full mix-blend-multiply"
                />
              </div>
              <figcaption className="mt-3 flex justify-between label text-stone">
                <span>At the bench</span>
                <span className="tabular-nums">Fig. 01</span>
              </figcaption>
            </figure>

            <div className="lg:col-span-7">
              <SectionHeading
                number="01"
                label="The workshop"
                id="heritage-title"
                title="A family heritage of craft, mechanics and metalwork."
              />
              <blockquote className="reveal mt-10 border-l-2 border-rosso pl-6">
                <p className="font-display text-[1.5rem] leading-snug text-ink italic md:text-[1.75rem]">
                  “{about.pullQuote}”
                </p>
                <footer className="mt-4 label text-stone">The founder</footer>
              </blockquote>
              <p className="reveal mt-8 max-w-[56ch] text-stone">{about.teaser}</p>
              <ButtonLink href="/about" variant="text" arrow className="mt-6">
                Read the story
              </ButtonLink>
            </div>
          </div>
        </section>

        <Marques />

        {/* ───────────── 02 Service pillars ───────────── */}
        <section aria-labelledby="services-title" className="bg-paper py-section">
          <div className="container-page">
            <SectionHeading
              number="02"
              label="Services"
              id="services-title"
              title="Five disciplines, one specialist."
              intro="From vintage LUCAS wiring to CAN and FlexRay networks, and from pre-purchase inspection to importation paperwork."
            />
            <ol className="mt-12 border-t border-ink/80">
              {servicePillars.map((p) => (
                <li key={p.id} className="reveal border-b border-rule">
                  <Link
                    href={`/services#${p.id}`}
                    className="group relative grid grid-cols-[auto_1fr_auto] items-center gap-x-4 gap-y-1 py-6 after:absolute after:inset-x-0 after:-bottom-px after:h-px after:origin-left after:scale-x-0 after:bg-rosso after:transition-transform after:duration-700 after:ease-out-expo hover:after:scale-x-100 focus-visible:after:scale-x-100 sm:gap-x-6 md:grid-cols-[2.5rem_3rem_minmax(0,17rem)_1fr_1.5rem] md:gap-x-8"
                  >
                    <span
                      className="hidden label text-brass tabular-nums md:col-start-1 md:row-start-1 md:block"
                      aria-hidden
                    >
                      {p.number}
                    </span>
                    <span className="col-start-1 row-span-2 row-start-1 flex size-12 items-center justify-center self-start border border-rule bg-ivory text-ink transition-colors duration-300 group-hover:border-charcoal group-hover:bg-charcoal group-hover:text-ivory md:col-start-2 md:row-span-1 md:self-center">
                      <PillarIcon name={p.icon} className="size-6" />
                    </span>
                    <span className="col-start-2 row-start-1 font-display text-[1.5rem] leading-tight text-ink transition-transform duration-500 ease-out-expo group-hover:translate-x-1.5 md:col-start-3 md:text-[1.75rem]">
                      {p.title}
                    </span>
                    <span className="col-start-2 row-start-2 text-sm text-stone md:col-start-4 md:row-start-1 md:text-[0.9375rem]">
                      {p.summary}
                    </span>
                    <ArrowUpRight
                      aria-hidden
                      strokeWidth={1.25}
                      className="col-start-3 row-start-1 size-6 text-stone transition-all group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-rosso md:col-start-5"
                    />
                  </Link>
                </li>
              ))}
            </ol>
            <ButtonLink href="/services" variant="text" arrow className="mt-8">
              All services and capabilities
            </ButtonLink>
          </div>
        </section>

        {/* ───────────── 03 Rates callout ───────────── */}
        <section
          aria-labelledby="rates-title"
          className="on-dark bg-charcoal pb-section text-ivory"
        >
          <ScrollStrip
            items={servicePillars.flatMap((s) => s.capabilities.map((c) => c.name))}
            className="mb-16 border-b border-charcoal-rule text-ivory/90 md:mb-24"
          />
          <div className="container-page grid gap-12 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <SectionHeading
                tone="dark"
                number="03"
                label="Rates"
                id="rates-title"
                title="Clear hourly rates, by appointment."
                intro="Estimates are charged as consultation services. Mechanical work is reserved for registered customers."
              />
              <ButtonLink href="/rates" variant="text-light" arrow className="mt-8">
                Rates &amp; FAQ
              </ButtonLink>
            </div>
            <div className="grid gap-5 sm:grid-cols-2 lg:col-span-7">
              {rates.map((r) => (
                <RateCard key={r.id} rate={r} tone="dark" />
              ))}
            </div>
          </div>
        </section>

        {/* ───────────── Contact CTA ───────────── */}
        <section aria-labelledby="cta-title" className="relative overflow-hidden py-section">
          <Image
            src={sketchImage}
            alt=""
            aria-hidden
            sizes="(min-width: 1024px) 50vw, 90vw"
            quality={60}
            className="drift pointer-events-none absolute top-1/2 -right-[20%] w-[90%] max-w-[46rem] -translate-y-1/2 opacity-[0.16] mix-blend-multiply select-none lg:right-[-4%] lg:w-[50%]"
          />
          <div className="relative container-page">
            <div className="reveal max-w-[40rem]">
              <p className="label text-brass">Get in touch</p>
              <h2 id="cta-title" className="mt-5 text-h2 text-ink">
                Begin with a consultation.
              </h2>
              <p className="mt-5 max-w-[52ch] text-lead text-stone">
                Send a note about the car. You&rsquo;ll receive a new customer registration form,
                and once you&rsquo;re registered we&rsquo;ll arrange a time to talk.
              </p>
              <div className="mt-9 flex flex-col gap-3 sm:flex-row sm:items-center">
                <ButtonLink href={bookingCta.href}>{bookingCta.label}</ButtonLink>
                <a
                  href={site.phone.href}
                  className="inline-flex min-h-11 items-center justify-center px-2 text-[0.9375rem] font-medium text-ink underline decoration-rule underline-offset-[6px] hover:decoration-rosso sm:justify-start"
                >
                  {site.phone.display}
                </a>
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex min-h-11 items-center justify-center px-2 text-[0.9375rem] font-medium text-ink underline decoration-rule underline-offset-[6px] hover:decoration-rosso sm:justify-start"
                >
                  {site.email}
                </a>
              </div>
            </div>
          </div>
        </section>
      </div>
    </PageTransition>
  );
}
