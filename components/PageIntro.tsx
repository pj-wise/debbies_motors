import type { ReactNode } from "react";
import { Breadcrumbs } from "@/components/Breadcrumbs";
import type { Crumb } from "@/lib/jsonld";

type Props = {
  eyebrow: string;
  title: ReactNode;
  lead?: ReactNode;
  meta?: ReactNode;
  children?: ReactNode;
  /** Trail after "Home", e.g. [{ name: "Services", path: "/services" }]. */
  breadcrumbs?: Crumb[];
};

/** Top-of-page header for interior pages: eyebrow, H1, lead, optional meta column. */
export function PageIntro({ eyebrow, title, lead, meta, children, breadcrumbs }: Props) {
  return (
    <section aria-labelledby="page-title" className="border-b border-rule">
      <div className="container-page grid gap-10 pt-14 pb-14 md:pt-20 md:pb-20 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-8">
          {breadcrumbs ? (
            <div className="mb-8">
              <Breadcrumbs trail={breadcrumbs} />
            </div>
          ) : null}
          <p className="label text-brass">{eyebrow}</p>
          <h1 id="page-title" className="mt-5 max-w-[18ch] text-h1 text-ink">
            {title}
          </h1>
          {lead ? <p className="mt-6 max-w-[58ch] text-lead text-stone">{lead}</p> : null}
          {children}
        </div>
        {meta ? (
          <aside className="self-end border-t border-rule pt-5 text-sm text-stone lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8">
            {meta}
          </aside>
        ) : null}
      </div>
    </section>
  );
}
