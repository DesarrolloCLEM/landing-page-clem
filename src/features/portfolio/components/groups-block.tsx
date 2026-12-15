import Link from "next/link";

import { Heading, IconBox } from "@/components/ui";
import { cn } from "@/lib/cn";
import { iconFor } from "@/lib/icons";

import type { PortfolioBlock, PortfolioGroupItem } from "../types";
import { BlockFrame, type Tone } from "./block-parts";

type GroupsBlockData = Extract<PortfolioBlock, { kind: "groups" }>;

const SEPARATOR = " · ";

/** Subspecialties come as one text joined by dots; a text without dots is a plain description. */
function parseGroup(group: PortfolioGroupItem) {
  const joined = group.body?.includes(SEPARATOR) ?? false;
  const chips = [...(joined ? (group.body?.split(SEPARATOR) ?? []) : []), ...(group.items ?? [])];
  return { description: joined ? undefined : group.body, chips };
}

function GroupTitle({ group }: { group: PortfolioGroupItem }) {
  if (!group.href) return group.title;
  return (
    <Link href={group.href} className="hover:text-primary hover:underline">
      {group.title}
    </Link>
  );
}

/**
 * Cards with an icon, the title and the subspecialties as chips, laid out in columns so cards of
 * different heights leave no gaps. Groups with nothing to list become a strip of larger chips.
 */
export function GroupsBlock({
  block,
  tone,
  id,
}: {
  block: GroupsBlockData;
  tone: Tone;
  id: string;
}) {
  const groups = block.items.map((group, index) => ({
    group,
    index,
    ...parseGroup(group),
  }));
  const cards = groups.filter((entry) => entry.description || entry.chips.length > 0);
  // Four plain cards fill a 2 x 2 grid; columns would leave the fourth one alone in its row.
  const grid = cards.length === 4 && cards.every((entry) => entry.chips.length === 0);
  const strip = groups.filter((entry) => !entry.description && entry.chips.length === 0);

  return (
    <BlockFrame tone={tone} id={id} title={block.title} body={block.body}>
      {cards.length > 0 && (
        <ul
          className={
            grid
              ? "grid gap-5 md:grid-cols-2"
              : "gap-5 [column-fill:balance] md:columns-2 lg:columns-3"
          }
        >
          {cards.map(({ group, index, description, chips }) => {
            const Icon = iconFor(group.title, index);
            return (
              <li
                key={group.title}
                className={cn(
                  "flex break-inside-avoid flex-col gap-4 rounded-card border border-border bg-white p-6 shadow-card",
                  !grid && "mb-5",
                )}
              >
                <div className="flex items-center gap-4">
                  <IconBox>
                    <Icon />
                  </IconBox>
                  <Heading as="h3" size="md" className="text-balance">
                    <GroupTitle group={group} />
                  </Heading>
                </div>
                {description ? (
                  <p className="text-base leading-relaxed text-muted">{description}</p>
                ) : null}
                {chips.length > 0 ? (
                  <ul className="flex flex-wrap gap-2">
                    {chips.map((chip) => (
                      <li
                        key={chip}
                        className="rounded-full bg-brand-50 px-3 py-1.5 text-[0.9375rem] leading-snug font-semibold text-brand-700"
                      >
                        {chip}
                      </li>
                    ))}
                  </ul>
                ) : null}
              </li>
            );
          })}
        </ul>
      )}
      {strip.length > 0 && (
        <ul className="flex flex-wrap gap-3">
          {strip.map(({ group, index }) => {
            const Icon = iconFor(group.title, index);
            return (
              <li
                key={group.title}
                className="flex items-center gap-2.5 rounded-full border border-border bg-white py-2.5 pr-5 pl-3 font-heading text-base font-bold text-navy shadow-card"
              >
                <Icon aria-hidden="true" className="size-5 shrink-0 text-primary" />
                <GroupTitle group={group} />
              </li>
            );
          })}
        </ul>
      )}
    </BlockFrame>
  );
}
