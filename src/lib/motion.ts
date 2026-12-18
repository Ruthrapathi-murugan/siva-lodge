import type { CSSProperties } from "react";

/** Stagger helper for scroll-reveal: <div data-reveal="up" style={delay(150)}> */
export function delay(ms: number): CSSProperties {
  return { "--delay": `${ms}ms` } as CSSProperties;
}
