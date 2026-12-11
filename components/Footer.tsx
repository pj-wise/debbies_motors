import Link from "next/link";
import { cacheLife } from "next/cache";
import { Wordmark } from "@/components/Wordmark";
import { marqueDisclaimer } from "@/content/marques";
import { MaybeTodo, Todo } from "@/components/Todo";
import { bookingCta, isTodo, mainNav, site, specialismNav } from "@/content/site";

async function CurrentYear() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  const { mailing, workshop } = site;
  return (
    <footer
      className="on-dark overflow-hidden bg-charcoal text-ivory-muted"
      aria-labelledby="footer-heading"
    >
      <h2 id="footer-heading" className="sr-only">
        Site footer
      </h2>
      <div className="container-page grid gap-12 py-16 md:grid-cols-2 lg:grid-cols-12 lg:py-20">
        <div className="lg:col-span-4">
          <Wordmark tone="ivory" size="lg" />
          <p className="mt-6 max-w-[34ch] text-sm leading-relaxed">
            Independent specialist for exotic Italian automobiles. Beverly Hills, California, since{" "}
            {site.foundingYear}.
          </p>
          <Link
            href={bookingCta.href}
            className="mt-6 inline-flex min-h-11 items-center text-[0.8125rem] font-semibold tracking-[0.14em] text-ivory uppercase underline decoration-brass-light underline-offset-[6px] hover:decoration-ivory"
          >
            {bookingCta.label}
          </Link>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-sans label text-brass-light">{workshop.label}</h3>
          <address className="mt-4 text-sm leading-relaxed not-italic">
            {workshop.locality}, California
            <br />
            {workshop.note}
            <br />
            Service radius: {site.serviceRadius}
          </address>
          <h3 className="mt-8 font-sans label text-brass-light">{mailing.label}</h3>
          <address className="mt-4 text-sm leading-relaxed not-italic">
            {mailing.streetAddress}
            <br />
            {mailing.locality}, {mailing.region} {mailing.postalCode}
          </address>
        </div>

        <div className="lg:col-span-3">
          <h3 className="font-sans label text-brass-light">Contact</h3>
          <ul className="mt-2 text-sm">
            <li>
              <a
                href={site.phone.href}
                className="inline-flex min-h-11 items-center text-ivory hover:underline"
              >
                {site.phone.display}
              </a>
            </li>
            <li>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center text-ivory hover:underline"
              >
                {site.email}
              </a>
            </li>
            <li className="mt-2 leading-relaxed">
              Hours: <MaybeTodo value={site.hours} />
            </li>
          </ul>
          <ul className="mt-6 flex flex-wrap gap-x-5 gap-y-2 text-sm" aria-label="Social profiles">
            {site.social.map((s) =>
              isTodo(s.href) ? (
                <li key={s.label}>
                  {s.label} <Todo>{s.href}</Todo>
                </li>
              ) : (
                <li key={s.label}>
                  <a href={s.href} className="inline-flex min-h-11 items-center hover:text-ivory">
                    {s.label}
                  </a>
                </li>
              ),
            )}
          </ul>
        </div>

        <nav aria-label="Footer" className="lg:col-span-2">
          <h3 className="font-sans label text-brass-light">Pages</h3>
          <ul className="mt-2 text-sm">
            {mainNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center hover:text-ivory"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
          <h3 className="mt-8 font-sans label text-brass-light">Specialisms</h3>
          <ul className="mt-2 text-sm">
            {specialismNav.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center hover:text-ivory"
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {/* Editorial signature: oversized wordmark rising into view (decorative). */}
      <div aria-hidden className="overflow-hidden select-none">
        <p
          data-wordmark="Debbie Motors"
          className="rise-big container-page font-display text-[clamp(3.5rem,15.5vw,14.5rem)] leading-[0.85] font-medium tracking-[-0.02em] whitespace-nowrap text-charcoal-raised italic before:content-[attr(data-wordmark)]"
        />
      </div>
      <div className="border-t border-charcoal-rule">
        <div className="container-page flex flex-col gap-2 py-6 text-xs tracking-wide sm:flex-row sm:items-center sm:justify-between">
          <p>
            © <CurrentYear /> {site.name}. Est. {site.foundingYear}.
          </p>
          <p className="tabular-nums">
            {site.registrations.map((r) => `${r.label} ${r.value}`).join("  ·  ")}
            {"  ·  "}
            {site.memberships.join(", ")}
          </p>
        </div>
        <p className="container-page pb-6 text-[0.6875rem] leading-relaxed text-ivory-muted/80">
          {marqueDisclaimer}
        </p>
      </div>
    </footer>
  );
}
