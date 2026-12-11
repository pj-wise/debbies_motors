import Link from "next/link";
import { ButtonLink } from "@/components/ButtonLink";
import { PageIntro } from "@/components/PageIntro";
import { PillarIcon } from "@/components/PillarIcon";
import { ServicePillar } from "@/components/ServicePillar";
import { servicePillars } from "@/content/services";
import { bookingCta } from "@/content/site";
import { PageTransition } from "@/components/PageTransition";
import { pageMetadata } from "@/lib/metadata";

export const metadata = pageMetadata({
  title: "Exotic Car Services in Beverly Hills, CA",
  description:
    "Ferrari and exotic car services in Beverly Hills: diagnostics, vintage LUCAS electrics, restoration, pre-purchase inspection, importation, smog compliance and mobile service.",
  path: "/services",
});

export default function ServicesPage() {
  const total = servicePillars.reduce((n, p) => n + p.capabilities.length, 0);
  return (
    <PageTransition>
      <div>
        <PageIntro
          breadcrumbs={[{ name: "Services", path: "/services" }]}
          eyebrow="Services"
          title="Five service pillars, one methodical approach."
          lead="Exotic Italian restoration, custom modification and advanced diagnostics, grouped so you can find what your car needs at a glance."
          meta={
            <dl className="grid grid-cols-2 gap-6">
              <div>
                <dt className="label">Pillars</dt>
                <dd className="mt-1 font-display text-[2.5rem] leading-none text-ink tabular-nums">
                  {String(servicePillars.length).padStart(2, "0")}
                </dd>
              </div>
              <div>
                <dt className="label">Capabilities</dt>
                <dd className="mt-1 font-display text-[2.5rem] leading-none text-ink tabular-nums">
                  {total}
                </dd>
              </div>
            </dl>
          }
        />

        <div className="container-page grid gap-x-12 lg:grid-cols-12">
          {/* Pillar index: horizontal chips on mobile, sticky sidebar on desktop */}
          <nav
            aria-label="Service pillars"
            className="sticky top-15 z-20 -mx-5 min-w-0 border-b border-rule bg-ivory px-5 sm:-mx-8 sm:px-8 lg:top-24 lg:col-span-3 lg:mx-0 lg:self-start lg:border-b-0 lg:bg-transparent lg:px-0 lg:pt-16"
          >
            <p className="hidden label text-stone lg:block">Index</p>
            <ol className="flex [scrollbar-width:none] gap-2 overflow-x-auto py-3 lg:mt-4 lg:flex-col lg:gap-0 lg:overflow-visible lg:border-t lg:border-rule lg:py-0">
              {servicePillars.map((p) => (
                <li key={p.id} className="shrink-0 lg:border-b lg:border-rule">
                  <Link
                    href={`#${p.id}`}
                    className="flex min-h-11 items-center gap-3 border border-rule px-3 text-sm whitespace-nowrap text-ink transition-colors hover:border-ink lg:border-0 lg:px-0 lg:py-3 lg:whitespace-normal lg:hover:text-rosso"
                  >
                    <span className="label text-brass tabular-nums" aria-hidden>
                      {p.number}
                    </span>
                    <PillarIcon name={p.icon} className="size-4 text-stone lg:hidden" />
                    {p.title}
                  </Link>
                </li>
              ))}
            </ol>
          </nav>

          <div className="min-w-0 pb-section lg:col-span-9 lg:pt-4">
            {servicePillars.map((p) => (
              <ServicePillar key={p.id} pillar={p} />
            ))}

            <aside
              aria-labelledby="services-cta"
              className="reveal mt-4 grid gap-6 border border-rule bg-paper p-6 sm:p-10 md:grid-cols-[1fr_auto] md:items-center"
            >
              <div>
                <h2 id="services-cta" className="text-h3 text-ink">
                  Not sure where your car fits?
                </h2>
                <p className="mt-2 max-w-[52ch] text-stone">
                  Start with a consultation. Estimates are charged as consultation services, from
                  $355/hour, by appointment only.
                </p>
              </div>
              <ButtonLink href={bookingCta.href}>{bookingCta.label}</ButtonLink>
            </aside>
          </div>
        </div>
      </div>
    </PageTransition>
  );
}
