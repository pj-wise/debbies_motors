import { cn } from "@/lib/cn";

/**
 * Rolls each digit into place like a mechanical odometer as it scrolls into view
 * (scroll-driven CSS; static where unsupported or with reduced motion).
 * The visual digits are aria-hidden; the real value is announced via `label`.
 */
export function Odometer({
  value,
  prefix = "",
  label,
  className,
}: {
  value: number;
  prefix?: string;
  label: string;
  className?: string;
}) {
  const digits = String(value).split("").map(Number);
  return (
    <span className={className}>
      <span className="sr-only">{label}</span>
      <span aria-hidden className={cn("odo")}>
        {prefix ? <span className="odo-cell">{prefix}</span> : null}
        {digits.map((d, i) => (
          <span key={i} className="odo-cell">
            <span
              className="odo-col"
              style={
                {
                  "--d": d,
                  animationRangeEnd: `cover ${14 + i * 6}%`,
                } as React.CSSProperties
              }
            >
              {Array.from({ length: 10 }, (_, n) => (
                <span key={n}>{n}</span>
              ))}
            </span>
          </span>
        ))}
      </span>
    </span>
  );
}
