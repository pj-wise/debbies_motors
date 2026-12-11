import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "outline-light" | "text" | "text-light";

const base =
  "group relative isolate inline-flex min-h-11 items-center justify-center gap-2 overflow-hidden font-sans text-[0.8125rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-300";

/** Panel that sweeps in from the left on hover — a tailored, not flashy, fill. */
const fill =
  "before:absolute before:inset-0 before:-z-10 before:origin-left before:scale-x-0 before:transition-transform before:duration-500 before:ease-out-expo hover:before:scale-x-100 focus-visible:before:scale-x-100 motion-reduce:before:transition-none";

export const buttonStyles: Record<Variant, string> = {
  primary: cn(base, fill, "bg-rosso px-6 py-3 text-ivory before:bg-rosso-deep"),
  outline: cn(base, fill, "border border-ink px-6 py-3 text-ink before:bg-ink hover:text-ivory"),
  "outline-light": cn(
    base,
    fill,
    "border border-ivory/70 px-6 py-3 text-ivory before:bg-ivory hover:border-ivory hover:text-charcoal",
  ),
  text: cn(base, "justify-start overflow-visible text-ink"),
  "text-light": cn(base, "justify-start overflow-visible text-ivory"),
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
  arrow?: boolean;
};

export function ButtonLink({ variant = "primary", className, children, arrow, ...rest }: Props) {
  const isText = variant === "text" || variant === "text-light";
  return (
    <Link className={cn(buttonStyles[variant], className)} {...rest}>
      <span
        className={cn(
          isText && "link-sweep",
          variant === "text" &&
            "[background-image:linear-gradient(var(--color-rosso),var(--color-rosso))] text-ink",
          variant === "text-light" &&
            "[background-image:linear-gradient(var(--color-brass-light),var(--color-brass-light))]",
        )}
      >
        {children}
      </span>
      {arrow ? (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-500 ease-out-expo group-hover:translate-x-1"
          strokeWidth={1.5}
        />
      ) : null}
    </Link>
  );
}
