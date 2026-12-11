import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

type Variant = "primary" | "outline" | "outline-light" | "text" | "text-light";

const base =
  "inline-flex min-h-11 items-center justify-center gap-2 font-sans text-[0.8125rem] font-semibold tracking-[0.14em] uppercase transition-colors duration-200";

export const buttonStyles: Record<Variant, string> = {
  primary: cn(base, "bg-rosso px-6 py-3 text-ivory hover:bg-rosso-deep active:bg-rosso-deep"),
  outline: cn(base, "border border-ink px-6 py-3 text-ink hover:bg-ink hover:text-ivory"),
  "outline-light": cn(
    base,
    "border border-ivory/70 px-6 py-3 text-ivory hover:border-ivory hover:bg-ivory hover:text-charcoal",
  ),
  text: cn(
    base,
    "group justify-start text-ink underline-offset-[6px] decoration-rosso decoration-1 hover:underline",
  ),
  "text-light": cn(
    base,
    "group justify-start text-ivory underline-offset-[6px] decoration-brass-light decoration-1 hover:underline",
  ),
};

type Props = Omit<ComponentProps<typeof Link>, "className"> & {
  variant?: Variant;
  className?: string;
  children: ReactNode;
  arrow?: boolean;
};

export function ButtonLink({ variant = "primary", className, children, arrow, ...rest }: Props) {
  return (
    <Link className={cn(buttonStyles[variant], className)} {...rest}>
      {children}
      {arrow ? (
        <ArrowRight
          aria-hidden
          className="size-4 transition-transform duration-200 group-hover:translate-x-0.5"
          strokeWidth={1.5}
        />
      ) : null}
    </Link>
  );
}
