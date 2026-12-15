import type { CSSProperties } from "react";

/** Sets the `--i` custom property (position in a sequence) that staggers the motion. */
export function indexStyle(index: number): CSSProperties {
  return { "--i": index } as CSSProperties;
}
