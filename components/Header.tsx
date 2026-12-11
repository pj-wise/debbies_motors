"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";
import { Wordmark } from "@/components/Wordmark";
import { buttonStyles } from "@/components/ButtonLink";
import { bookingCta, mainNav, site } from "@/content/site";
import { cn } from "@/lib/cn";

const isActive = (pathname: string, href: string) =>
  href === "/" ? pathname === "/" : pathname === href || pathname.startsWith(`${href}/`);

/**
 * Fixed header that condenses after a little scroll. A same-height spacer is
 * rendered in flow, so condensing never shifts layout (CLS stays 0).
 * Mobile uses a native <dialog> (focus containment, Esc to close, inert page).
 */
export function Header() {
  const pathname = usePathname();
  const [condensed, setCondensed] = useState(false);
  const sentinel = useRef<HTMLDivElement>(null);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const io = new IntersectionObserver(([entry]) => setCondensed(!entry.isIntersecting));
    io.observe(el);
    return () => io.disconnect();
  }, []);

  // Close the menu whenever the route changes (state survives navigation under cacheComponents).
  useEffect(() => {
    dialog.current?.close();
  }, [pathname]);

  const openMenu = () => {
    dialog.current?.showModal();
    document.documentElement.style.overflow = "hidden";
  };
  const closeMenu = () => dialog.current?.close();
  const onDialogClose = () => {
    document.documentElement.style.overflow = "";
    menuButton.current?.focus();
  };

  return (
    <>
      {/* Scroll sentinel: once it leaves the viewport the header condenses. */}
      <div ref={sentinel} aria-hidden className="pointer-events-none absolute top-0 h-6 w-px" />
      <div aria-hidden className="h-header" />

      <header
        style={{ viewTransitionName: "site-header" }}
        className={cn(
          "fixed inset-x-0 top-0 z-50 border-b bg-ivory transition-[height,border-color,box-shadow] duration-300 ease-atelier",
          condensed
            ? "h-15 border-rule shadow-[0_1px_0_0_rgb(28_26_23/0.04),0_8px_24px_-16px_rgb(28_26_23/0.25)]"
            : "h-header border-transparent",
        )}
      >
        <div className="container-page flex h-full items-center justify-between gap-6">
          <Link href="/" className="flex min-h-11 items-center">
            <Wordmark
              size="md"
              className={cn(
                "origin-left transition-transform duration-300 ease-atelier",
                condensed && "scale-[0.86]",
              )}
            />
            <span className="sr-only">, home</span>
          </Link>

          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex items-center gap-1">
              {mainNav.map((item) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href}>
                    <Link
                      href={item.href}
                      aria-current={active ? "page" : undefined}
                      className={cn(
                        "relative inline-flex min-h-11 items-center px-3 text-[0.8125rem] font-semibold tracking-[0.12em] uppercase transition-colors",
                        "after:absolute after:inset-x-3 after:bottom-2 after:h-px after:origin-left after:bg-rosso after:transition-transform after:duration-300",
                        active
                          ? "text-ink after:scale-x-100"
                          : "text-stone after:scale-x-0 hover:text-ink hover:after:scale-x-100",
                      )}
                    >
                      {item.label}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="flex items-center gap-2">
            <Link
              href={bookingCta.href}
              aria-label={bookingCta.label}
              className={cn(buttonStyles.primary, "px-4 sm:px-5")}
            >
              <span aria-hidden className="sm:hidden">
                Book
              </span>
              <span aria-hidden className="hidden sm:inline">
                {bookingCta.label}
              </span>
            </Link>
            <button
              ref={menuButton}
              type="button"
              onClick={openMenu}
              aria-haspopup="dialog"
              aria-controls="site-menu"
              className="-mr-2 inline-flex size-11 items-center justify-center text-ink lg:hidden"
            >
              <Menu aria-hidden className="size-6" strokeWidth={1.5} />
              <span className="sr-only">Open menu</span>
            </button>
          </div>
        </div>
      </header>

      <dialog
        ref={dialog}
        id="site-menu"
        aria-label="Site menu"
        onClose={onDialogClose}
        className="menu-dialog on-dark bg-charcoal text-ivory"
      >
        <div className="container-page flex h-full flex-col">
          <div className="flex h-header shrink-0 items-center justify-between">
            <Wordmark size="md" tone="ivory" />
            <button
              type="button"
              onClick={closeMenu}
              className="-mr-2 inline-flex size-11 items-center justify-center"
            >
              <X aria-hidden className="size-6" strokeWidth={1.5} />
              <span className="sr-only">Close menu</span>
            </button>
          </div>

          <nav aria-label="Main" className="mt-6 flex-1 overflow-y-auto">
            <ul className="border-t border-charcoal-rule">
              {mainNav.map((item, i) => {
                const active = isActive(pathname, item.href);
                return (
                  <li key={item.href} className="border-b border-charcoal-rule">
                    <Link
                      href={item.href}
                      onClick={closeMenu}
                      aria-current={active ? "page" : undefined}
                      className="flex min-h-14 items-baseline gap-5 py-3"
                    >
                      <span className="w-6 label text-brass-light tabular-nums" aria-hidden>
                        {String(i + 1).padStart(2, "0")}
                      </span>
                      <span
                        className={cn(
                          "font-display text-[2rem] leading-tight",
                          active ? "text-ivory italic" : "text-ivory/85",
                        )}
                      >
                        {item.label}
                      </span>
                      {active ? (
                        <span aria-hidden className="ml-auto size-1.5 self-center bg-rosso" />
                      ) : null}
                    </Link>
                  </li>
                );
              })}
            </ul>
          </nav>

          <div className="shrink-0 space-y-5 border-t border-charcoal-rule py-6">
            <Link
              href={bookingCta.href}
              onClick={closeMenu}
              className={cn(buttonStyles.primary, "w-full")}
            >
              {bookingCta.label}
            </Link>
            <div className="flex flex-wrap justify-between gap-x-6 gap-y-1 text-sm text-ivory-muted">
              <a href={site.phone.href} className="inline-flex min-h-11 items-center">
                {site.phone.display}
              </a>
              <a href={`mailto:${site.email}`} className="inline-flex min-h-11 items-center">
                {site.email}
              </a>
            </div>
          </div>
        </div>
      </dialog>
    </>
  );
}
