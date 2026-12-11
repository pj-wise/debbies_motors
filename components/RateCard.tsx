import { Odometer } from "@/components/Odometer";
import { formatRate, type Rate } from "@/content/rates";
import { cn } from "@/lib/cn";

/** Spec-sheet style rate card. */
export function RateCard({
  rate,
  tone = "light",
  headingLevel: H = "h3",
}: {
  rate: Rate;
  tone?: "light" | "dark";
  headingLevel?: "h2" | "h3";
}) {
  const dark = tone === "dark";
  return (
    <article
      aria-labelledby={`rate-${rate.id}`}
      className={cn(
        "reveal relative flex flex-col border p-6 transition-colors duration-500 sm:p-8",
        dark
          ? "border-charcoal-rule bg-charcoal-raised hover:border-brass-light/50"
          : "border-rule bg-ivory hover:border-brass/50",
      )}
    >
      {/* corner registration marks */}
      <span
        aria-hidden
        className={cn(
          "absolute top-3 right-3 size-3 border-t border-r",
          dark ? "border-brass-light/60" : "border-brass/60",
        )}
      />
      <p className={cn("label tabular-nums", dark ? "text-brass-light" : "text-brass")}>
        {rate.label}
      </p>
      <H id={`rate-${rate.id}`} className={cn("mt-3 text-h3", dark ? "text-ivory" : "text-ink")}>
        {rate.title}
      </H>

      <p className={cn("mt-6 flex items-baseline gap-2", dark ? "text-ivory" : "text-ink")}>
        <span className={cn("label", dark ? "text-ivory-muted" : "text-stone")}>
          {rate.qualifier}
        </span>
        <span className="font-display text-[3.5rem] leading-none font-medium tabular-nums sm:text-[4rem]">
          <Odometer value={rate.amount} prefix="$" label={formatRate(rate.amount)} />
        </span>
        <span className={cn("text-sm", dark ? "text-ivory-muted" : "text-stone")}>
          / {rate.unit}
        </span>
      </p>

      <dl
        className={cn(
          "mt-6 border-t text-sm",
          dark ? "border-charcoal-rule text-ivory-muted" : "border-rule text-stone",
        )}
      >
        <div className={cn("border-b py-3", dark ? "border-charcoal-rule" : "border-rule")}>
          <dt className="label">Conditions</dt>
          <dd className="mt-2 flex flex-wrap gap-2">
            {rate.conditions.map((c) => (
              <span
                key={c}
                className={cn(
                  "border px-2.5 py-1 text-[0.8125rem] font-medium",
                  dark ? "border-brass-light/40 text-ivory" : "border-ink/25 text-ink",
                )}
              >
                {c}
              </span>
            ))}
          </dd>
        </div>
        <div className="py-3">
          <dt className="sr-only">Note</dt>
          <dd>{rate.includes}</dd>
        </div>
      </dl>
    </article>
  );
}
