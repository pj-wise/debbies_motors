import { cn } from "@/lib/cn";

/**
 * Visible placeholder for content the client has not supplied yet.
 * Renders the raw `[[TODO: …]]` string so it is impossible to miss and easy to grep.
 */
export function Todo({ children, className }: { children: string; className?: string }) {
  return (
    <span
      className={cn(
        "inline-block border border-dashed border-current/60 px-1.5 py-0.5 font-mono text-[0.75em] leading-snug",
        className,
      )}
    >
      {children}
    </span>
  );
}

/** Render a value, or a <Todo> badge if the value is still a placeholder. */
export function MaybeTodo({ value, className }: { value: string; className?: string }) {
  return value.startsWith("[[TODO") ? <Todo className={className}>{value}</Todo> : <>{value}</>;
}
