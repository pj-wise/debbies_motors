import { cn } from "@/lib/cn";

type Props = { className?: string; size?: "sm" | "md" | "lg"; tone?: "ink" | "ivory" };

/**
 * Typographic Debbie Motors wordmark, a stand-in for a vector logo, which was
 * not supplied ([[TODO: vector logo]]). Echoes the original lockup: a script
 * name over a tracked "Automobile Services" line.
 */
export function Wordmark({ className, size = "md", tone = "ink" }: Props) {
  return (
    <span
      className={cn(
        "inline-flex flex-col leading-none",
        tone === "ivory" ? "text-ivory" : "text-ink",
        className,
      )}
    >
      <span
        className={cn(
          "font-display font-medium tracking-[-0.01em] italic",
          size === "sm" && "text-[1.375rem]",
          size === "md" && "text-[1.375rem] sm:text-[1.75rem]",
          size === "lg" && "text-[2.5rem]",
        )}
      >
        Debbie Motors
      </span>
      <span
        className={cn(
          "mt-1 font-sans font-semibold tracking-[0.32em] uppercase",
          size === "lg" ? "text-[0.6875rem]" : "text-[0.5625rem]",
          tone === "ivory" ? "text-brass-light" : "text-brass",
        )}
      >
        Automobile Services
      </span>
    </span>
  );
}
