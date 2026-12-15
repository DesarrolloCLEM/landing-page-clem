import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Heading, type HeadingLevel } from "./heading";
import { IconBox, type IconBoxProps } from "./icon-box";

export type IconCard = {
  title: ReactNode;
  description?: ReactNode;
  icon: LucideIcon;
  tone?: IconBoxProps["tone"];
};

export type IconCardGridProps = {
  items: IconCard[];
  titleAs?: HeadingLevel;
  className?: string;
};

type GridRule = { grid: string; item?: (index: number) => string };

// Columns of the wide layouts. Each card spans 2 tracks of a 6- or 8-track grid so the cards of
// an incomplete last row can be centered instead of left aligned.
const wide = {
  3: { grid: "lg:grid-cols-6", span: "lg:col-span-2", full: "lg:col-span-6" },
  4: { grid: "xl:grid-cols-8", span: "xl:col-span-2", full: "xl:col-span-8" },
} as const;

// Track where the first card of an incomplete last row starts, by columns and cards left over.
const lastRowStart: Record<3 | 4, Record<number, string>> = {
  3: { 2: "lg:col-start-2" },
  4: { 2: "xl:col-start-3", 3: "xl:col-start-2" },
};

/**
 * The column rule depends on the number of cards so no card is left alone in the last row: it
 * picks 3 or 4 columns, centers an incomplete last row and, when a single card would be left
 * over in both layouts, stretches it across the full row. Works for any count.
 */
function gridRule(count: number): GridRule {
  if (count <= 1) return { grid: "mx-auto max-w-md" };
  if (count === 2) return { grid: "mx-auto max-w-3xl sm:grid-cols-2" };
  if (count === 4) return { grid: "sm:grid-cols-2 xl:grid-cols-4" };

  const columns = [3, 4] as const;
  const cols = columns.find((c) => count % c === 0) ?? columns.find((c) => count % c !== 1) ?? 3;
  const { grid, span, full } = wide[cols];
  const leftover = count % cols;
  const lastRowFirst = count - leftover;
  // Two columns below the wide layout: an odd last card spans both.
  const oddLast = cols === 3 ? "sm:max-lg:last:col-span-2" : "sm:max-xl:last:col-span-2";
  const pairLast = count % 2 === 1 ? oddLast : "";

  return {
    grid: cn("sm:grid-cols-2", grid),
    item: (index) =>
      cn(
        span,
        pairLast,
        index === count - 1 && leftover === 1 && full,
        index === lastRowFirst && leftover > 1 && lastRowStart[cols][leftover],
      ),
  };
}

/** Cards with an icon, a title and a short text. All the cards of a row share the same height. */
export function IconCardGrid({ items, titleAs = "h3", className }: IconCardGridProps) {
  const rule = gridRule(items.length);
  return (
    <ul className={cn("motion-stagger grid gap-4 sm:gap-5", rule.grid, className)}>
      {items.map((item, index) => {
        const Icon = item.icon;
        return (
          <li
            key={index}
            className={cn(
              "flex h-full flex-col gap-3 rounded-card border border-border bg-white p-6 shadow-card",
              rule.item?.(index),
            )}
          >
            <IconBox tone={item.tone}>
              <Icon />
            </IconBox>
            <Heading as={titleAs} size="sm">
              {item.title}
            </Heading>
            {item.description && (
              <p className="text-[0.9375rem] leading-relaxed text-muted">{item.description}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
