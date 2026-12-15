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

// The column rule depends on the number of cards so the last row is never left with an orphan.
// Odd counts that no regular grid can split use a 6- or 12-column grid with wider last cards.
function gridRule(count: number): GridRule {
  if (count <= 1) return { grid: "mx-auto max-w-md" };
  if (count === 2) return { grid: "mx-auto max-w-3xl sm:grid-cols-2" };
  if (count === 4 || count === 8) return { grid: "sm:grid-cols-2 xl:grid-cols-4" };
  if (count % 3 === 0) return { grid: "md:grid-cols-3" };
  if (count === 5) {
    return {
      grid: "sm:grid-cols-2 lg:grid-cols-6",
      item: (index) =>
        cn("sm:max-lg:last:col-span-2", index < 3 ? "lg:col-span-2" : "lg:col-span-3"),
    };
  }
  if (count === 7) {
    return {
      grid: "sm:grid-cols-2 lg:grid-cols-12",
      item: (index) =>
        cn("sm:max-lg:last:col-span-2", index < 4 ? "lg:col-span-3" : "lg:col-span-4"),
    };
  }
  if (count % 4 === 0) return { grid: "sm:grid-cols-2 xl:grid-cols-4" };
  return { grid: "grid-cols-[repeat(auto-fit,minmax(min(100%,16rem),1fr))]" };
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
              <p className="text-sm leading-relaxed text-muted">{item.description}</p>
            )}
          </li>
        );
      })}
    </ul>
  );
}
