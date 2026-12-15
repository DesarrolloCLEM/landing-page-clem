import { ArrowRight, Check } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { ExternalLink, HighlightBlock, IconCardGrid, SignalList, StatCard } from "@/components/ui";
import { cn } from "@/lib/cn";

import type { ContentItem, ContentSection } from "@/config/services";
import { iconFor } from "@/lib/icons";

const statColumns: Record<number, string> = {
  1: "mx-auto max-w-xs",
  2: "mx-auto max-w-2xl sm:grid-cols-2",
  3: "sm:grid-cols-3",
  4: "sm:grid-cols-2 lg:grid-cols-4",
};

/** Title of an item, as a link when the data gives it an `href`. */
function ItemTitle({ item, className }: { item: ContentItem; className?: string }) {
  if (!item.href) return <span className={className}>{item.title}</span>;
  const linkClassName = cn(
    "inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline",
    className,
  );
  return item.external ? (
    <ExternalLink href={item.href} className={linkClassName}>
      {item.title}
    </ExternalLink>
  ) : (
    <Link href={item.href} className={linkClassName}>
      {item.title}
      <ArrowRight aria-hidden="true" className="size-4 shrink-0" />
    </Link>
  );
}

/** Description and tags of a card. IconCardGrid wraps it in a `<p>`, so only inline elements. */
function CardText({ item }: { item: ContentItem }): ReactNode {
  if (!item.description && !item.tags) return undefined;
  return (
    <>
      {item.description}
      {item.tags && (
        <span className="mt-3 flex flex-wrap gap-1.5">
          {item.tags.map((tag) => (
            <span
              key={tag}
              className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
            >
              {tag}
            </span>
          ))}
        </span>
      )}
    </>
  );
}

/** Renders the items of a section with the block that matches its `layout`. */
export function SectionBody({ section }: { section: ContentSection }) {
  const items = section.items ?? [];
  if (items.length === 0) return null;

  switch (section.layout) {
    case "stats":
      return (
        <dl
          className={cn("grid gap-4", statColumns[items.length] ?? "sm:grid-cols-2 lg:grid-cols-4")}
        >
          {items.map((item) => (
            <StatCard
              key={item.title + item.description}
              variant="card"
              value={item.title}
              label={item.description ?? ""}
            />
          ))}
        </dl>
      );
    case "checklist":
      return (
        <SignalList
          items={items.map((item) => ({
            icon: Check,
            label: (
              <span>
                <ItemTitle item={item} />
                {item.description && (
                  <span className="font-normal text-muted"> — {item.description}</span>
                )}
              </span>
            ),
          }))}
        />
      );
    case "list":
      return (
        <ul className="flex flex-wrap gap-2">
          {items.map((item) => (
            <li key={item.title}>
              {item.href ? (
                <Link
                  href={item.href}
                  className="inline-flex min-h-11 items-center gap-1 rounded-full border border-brand-200 bg-white px-4 font-semibold text-brand-700 transition-colors hover:border-primary hover:bg-brand-50"
                >
                  {item.title}
                  <ArrowRight aria-hidden="true" className="size-4" />
                </Link>
              ) : (
                <span className="inline-flex min-h-11 items-center rounded-full bg-white px-4 font-semibold text-ink-muted">
                  {item.title}
                </span>
              )}
              {item.description && <span className="sr-only">: {item.description}</span>}
            </li>
          ))}
        </ul>
      );
    default:
      // A lone card in a grid sits centered and looks orphaned: it becomes a highlight block.
      if (items.length === 1 && !items[0].href && !items[0].tags) {
        return (
          <HighlightBlock
            titleAs="h3"
            icon={iconFor(items[0].title, 0)}
            title={items[0].title}
            description={items[0].description}
          />
        );
      }
      // "cards" and "tags" share the icon card: tags are shown as chips under the text.
      return (
        <IconCardGrid
          items={items.map((item, index) => ({
            title: <ItemTitle item={item} />,
            description: <CardText item={item} />,
            icon: iconFor(item.title, index),
          }))}
        />
      );
  }
}
