"use client";

import { CircleAlert, CircleCheck, LoaderCircle } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/cn";

export const inputStyles =
  "block w-full min-h-12 border border-rule bg-ivory px-4 py-3 text-base text-ink placeholder:text-stone/80 transition-colors hover:border-stone focus:border-ink focus:outline-2 focus:outline-offset-2 focus:outline-rosso aria-invalid:border-rosso";

type FieldProps = {
  id: string;
  label: string;
  required?: boolean;
  hint?: string;
  error?: string;
  className?: string;
  children: (a11y: {
    id: string;
    "aria-invalid": boolean;
    "aria-describedby"?: string;
    "aria-required"?: boolean;
  }) => ReactNode;
};

/** Label + control + hint + error, with ids and ARIA wired up. */
export function Field({ id, label, required, hint, error, className, children }: FieldProps) {
  const hintId = hint ? `${id}-hint` : undefined;
  const errorId = error ? `${id}-error` : undefined;
  const describedBy = [hintId, errorId].filter(Boolean).join(" ") || undefined;
  return (
    <div className={className}>
      <label htmlFor={id} className="flex items-baseline justify-between gap-3">
        <span className="label text-ink">{label}</span>
        <span className="text-xs text-stone">{required ? "Required" : "Optional"}</span>
      </label>
      {hint ? (
        <p id={hintId} className="mt-1 text-sm text-stone">
          {hint}
        </p>
      ) : null}
      <div className="mt-2">
        {children({
          id,
          "aria-invalid": Boolean(error),
          "aria-describedby": describedBy,
          "aria-required": required || undefined,
        })}
      </div>
      {error ? (
        <p id={errorId} className="mt-2 flex items-start gap-1.5 text-sm text-rosso">
          <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          {error}
        </p>
      ) : null}
    </div>
  );
}

/**
 * Honeypot. Visually hidden and skipped by keyboard/AT; bots that fill every
 * field are silently discarded by the server action.
 */
export function Honeypot(props: ComponentProps<"input">) {
  return (
    <div aria-hidden className="absolute -left-[9999px] h-px w-px overflow-hidden">
      <label>
        Website (leave blank)
        <input type="text" tabIndex={-1} autoComplete="off" {...props} />
      </label>
    </div>
  );
}

export function SubmitButton({ pending, children }: { pending: boolean; children: ReactNode }) {
  return (
    <button
      type="submit"
      disabled={pending}
      aria-disabled={pending}
      className="inline-flex min-h-12 w-full items-center justify-center gap-2 bg-rosso px-8 py-3 text-[0.8125rem] font-semibold tracking-[0.14em] text-ivory uppercase transition-colors hover:bg-rosso-deep disabled:cursor-wait disabled:opacity-80 sm:w-auto"
    >
      {pending ? (
        <LoaderCircle aria-hidden className="size-4 animate-spin" strokeWidth={1.75} />
      ) : null}
      {pending ? "Sending…" : children}
    </button>
  );
}

export function FormStatus({ status }: { status: { ok: boolean; message: string } | null }) {
  return (
    <div role="status" aria-live="polite" className="min-h-0">
      {status ? (
        <p
          className={cn(
            "flex items-start gap-2 border-l-2 px-4 py-3 text-sm",
            status.ok ? "border-ink bg-paper text-ink" : "border-rosso bg-paper text-rosso",
          )}
        >
          {status.ok ? (
            <CircleCheck aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          ) : (
            <CircleAlert aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
          )}
          {status.message}
        </p>
      ) : null}
    </div>
  );
}

/** Shared submit helper: JSON payload plus optional files, posted to the server action. */
export function toFormData(values: Record<string, unknown>, files: Record<string, File> = {}) {
  const fd = new FormData();
  const payload = Object.fromEntries(Object.entries(values).filter(([k]) => !(k in files)));
  fd.set("payload", JSON.stringify(payload));
  for (const [k, f] of Object.entries(files)) fd.set(k, f);
  return fd;
}
