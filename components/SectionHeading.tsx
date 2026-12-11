import type { ReactNode } from "react";
import { cn } from "@/lib/cn";

type Props = {
  number: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  tone?: "light" | "dark";
  as?: "h1" | "h2";
  id?: string;
  className?: string;
};

/**
 * Catalogue-style section head: a hairline with "01 / LABEL" above a serif title.
 */
export function SectionHeading({
  number,
  label,
  title,
  intro,
  tone = "light",
  as: Heading = "h2",
  id,
  className,
}: Props) {
  const dark = tone === "dark";
  return (
    <header className={cn("reveal", className)}>
      <div className="relative flex items-baseline justify-between gap-6 pt-4">
        <span
          aria-hidden
          className={cn(
            "rule-draw absolute inset-x-0 top-0 h-px",
            dark ? "bg-charcoal-rule" : "bg-rule",
          )}
        />
        <span aria-hidden className="rule-draw absolute top-0 left-0 h-px w-10 bg-rosso" />
        <p className={cn("label tabular-nums", dark ? "text-brass-light" : "text-brass")}>
          <span aria-hidden>{number} / </span>
          <span className="sr-only">Section {number}: </span>
          {label}
        </p>
      </div>
      <Heading
        id={id}
        className={cn(
          "mt-6 max-w-[22ch]",
          Heading === "h1" ? "text-h1" : "text-h2",
          dark ? "text-ivory" : "text-ink",
        )}
      >
        {title}
      </Heading>
      {intro ? (
        <div
          className={cn("mt-5 max-w-[60ch] text-lead", dark ? "text-ivory-muted" : "text-stone")}
        >
          {intro}
        </div>
      ) : null}
    </header>
  );
}
