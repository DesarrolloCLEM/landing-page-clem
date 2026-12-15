import { Check, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { IconBox, type IconBoxProps } from "./icon-box";

export type Signal = { label: ReactNode; icon?: LucideIcon };

export type SignalListProps = {
  items: Signal[];
  tone?: IconBoxProps["tone"];
  className?: string;
};

/** Checklist of signs or conditions, each with an icon in a soft colored box. */
export function SignalList({ items, tone = "primary", className }: SignalListProps) {
  return (
    <ul className={cn("grid gap-3 sm:grid-cols-2", className)}>
      {items.map((item, index) => {
        const Icon = item.icon ?? Check;
        return (
          <li
            key={index}
            className="flex items-center gap-3 rounded-xl border border-border bg-white p-3 text-[0.9375rem] font-semibold text-heading shadow-card"
          >
            <IconBox tone={tone} className="size-10 rounded-xl [&_svg]:size-5">
              <Icon />
            </IconBox>
            {item.label}
          </li>
        );
      })}
    </ul>
  );
}
