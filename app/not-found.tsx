import Image from "next/image";
import Link from "next/link";
import type { Metadata } from "next";
import { ButtonLink } from "@/components/ButtonLink";
import { mainNav } from "@/content/site";
import sketchImage from "@/public/images/engine-sketch.webp";

export const metadata: Metadata = {
  title: "Page not found",
  robots: { index: false },
};

export default function NotFound() {
  return (
    <section
      aria-labelledby="nf-title"
      className="on-dark relative isolate overflow-hidden bg-charcoal py-section text-ivory"
    >
      <Image
        src={sketchImage}
        alt=""
        aria-hidden
        sizes="(min-width: 1024px) 55vw, 100vw"
        quality={60}
        className="pointer-events-none absolute top-1/2 right-[-25%] -z-10 w-[110%] max-w-[52rem] -translate-y-1/2 opacity-[0.14] mix-blend-screen invert select-none lg:right-[-5%] lg:w-[55%]"
      />
      <div className="container-page">
        <p className="label text-brass-light">Error 404 · Part not found</p>
        <h1 id="nf-title" className="mt-6 max-w-[16ch] text-h1">
          This part isn&rsquo;t in the catalogue.
        </h1>
        <p className="mt-6 max-w-[48ch] text-lead text-ivory-muted">
          The page you&rsquo;re looking for may have moved when the site was rebuilt. Try one of
          these instead.
        </p>
        <ul className="mt-10 max-w-md border-t border-charcoal-rule">
          {mainNav.map((item, i) => (
            <li key={item.href} className="border-b border-charcoal-rule">
              <Link
                href={item.href}
                className="flex min-h-12 items-center gap-5 hover:text-brass-light"
              >
                <span className="w-6 label text-brass-light tabular-nums" aria-hidden>
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span className="font-display text-[1.375rem]">{item.label}</span>
              </Link>
            </li>
          ))}
        </ul>
        <ButtonLink href="/" className="mt-10">
          Return home
        </ButtonLink>
      </div>
    </section>
  );
}
