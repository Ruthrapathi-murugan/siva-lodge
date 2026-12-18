import { ViewTransition, type ReactNode } from "react";

/**
 * Wrap each page's content in this. On navigation the old page fades out and
 * the new one rises in (styles: `.page` in globals.css). Browsers without the
 * View Transitions API simply switch pages instantly.
 */
export function PageTransition({ children }: { children: ReactNode }) {
  return (
    <ViewTransition enter="page" exit="page" default="none">
      {children}
    </ViewTransition>
  );
}
