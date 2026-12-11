import { ViewTransition, type ReactNode } from "react";

/**
 * Soft fade-and-rise between pages on client navigation (React <ViewTransition>).
 * Wrap each page's content (not the layout: layouts persist, so enter/exit never fire).
 * Animation CSS lives in globals.css under ::view-transition-*(.page).
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
