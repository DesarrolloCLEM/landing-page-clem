import { Check, Minus } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

import { Grid } from "@/components/layout";
import { Accordion, AccordionItem, Badge } from "@/components/ui";
import { cn } from "@/lib/cn";

import type { PortfolioBlock } from "../types";
import { BlockCta, BlockFrame, type Tone } from "./block-parts";

type Kind<K extends PortfolioBlock["kind"]> = Extract<PortfolioBlock, { kind: K }>;
type FrameProps = { tone: Tone; id: string };

/** Anchor id for an accordion item, derived from its title. */
function slugify(value: string) {
  return value
    .toLowerCase()
    .normalize("NFD")
    .replace(/\p{Diacritic}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function ComparisonValue({ value }: { value: boolean | string }): ReactNode {
  if (typeof value === "string") return <span className="font-semibold text-navy">{value}</span>;
  return value ? (
    <>
      <Check aria-hidden="true" className="mx-auto size-5 text-health-strong" />
      <span className="sr-only">Incluido</span>
    </>
  ) : (
    <>
      <Minus aria-hidden="true" className="mx-auto size-5 text-ink-muted" />
      <span className="sr-only">No incluido</span>
    </>
  );
}

export function StatsBlock({ block, ...frame }: { block: Kind<"stats"> } & FrameProps) {
  return (
    <BlockFrame {...frame} title={block.title}>
      <dl
        className={cn(
          "grid gap-4 sm:grid-cols-2 sm:gap-5",
          block.items.length === 4 ? "lg:grid-cols-4" : "lg:grid-cols-3",
        )}
      >
        {block.items.map((item) => (
          <div
            key={`${item.value}-${item.title ?? ""}`}
            className="flex flex-col gap-1 rounded-card border border-border bg-white p-6 shadow-card"
          >
            <dt className="font-heading text-3xl font-extrabold text-primary">{item.value}</dt>
            <dd className="flex flex-col gap-1">
              {item.title ? (
                <span className="font-heading font-bold text-navy">{item.title}</span>
              ) : null}
              {item.body ? (
                <span className="text-sm leading-relaxed text-ink-muted">{item.body}</span>
              ) : null}
            </dd>
          </div>
        ))}
      </dl>
    </BlockFrame>
  );
}

export function GroupsBlock({ block, ...frame }: { block: Kind<"groups"> } & FrameProps) {
  return (
    <BlockFrame {...frame} title={block.title} body={block.body}>
      <Grid as="ul" cols={3} gap="md">
        {block.items.map((group) => (
          <li
            key={group.title}
            className="flex flex-col gap-2 rounded-card border border-border bg-white p-6 shadow-card"
          >
            <h3 className="font-heading text-lg font-bold text-navy">
              {group.href ? (
                <Link href={group.href} className="hover:text-primary hover:underline">
                  {group.title}
                </Link>
              ) : (
                group.title
              )}
            </h3>
            {group.body ? (
              <p className="text-sm leading-relaxed text-ink-muted">{group.body}</p>
            ) : null}
            {group.items && group.items.length > 0 ? (
              <ul className="flex flex-col gap-1 text-sm text-ink-muted">
                {group.items.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            ) : null}
          </li>
        ))}
      </Grid>
    </BlockFrame>
  );
}

export function PhotoCardsBlock({ block, ...frame }: { block: Kind<"photoCards"> } & FrameProps) {
  const cols = block.cols ?? 4;
  // The grid is 1 column on mobile, 2 from `sm` and `cols` from `lg`.
  const sizes =
    cols === 2
      ? "(min-width: 1024px) 600px, (min-width: 640px) 50vw, 100vw"
      : cols === 3
        ? "(min-width: 1024px) 400px, (min-width: 640px) 50vw, 100vw"
        : "(min-width: 1024px) 300px, (min-width: 640px) 50vw, 100vw";
  return (
    <BlockFrame {...frame} title={block.title} body={block.body}>
      <Grid as="ul" cols={cols} gap="md">
        {block.items.map((item) => {
          const media = (
            <>
              <div className="relative aspect-[3/2]">
                <Image
                  src={item.image.src}
                  alt={item.image.alt}
                  fill
                  sizes={sizes}
                  className="object-cover"
                />
              </div>
              <div className="flex flex-1 flex-col gap-1.5 p-4">
                <h3 className="font-heading text-base font-bold text-navy">{item.title}</h3>
                {item.body ? (
                  <p className="text-sm leading-relaxed text-ink-muted">{item.body}</p>
                ) : null}
              </div>
            </>
          );
          return (
            <li key={item.title}>
              {item.href ? (
                <Link
                  href={item.href}
                  className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card transition-shadow hover:shadow-card-hover"
                >
                  {media}
                </Link>
              ) : (
                <div className="flex h-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card">
                  {media}
                </div>
              )}
            </li>
          );
        })}
      </Grid>
    </BlockFrame>
  );
}

export function RoomsBlock({ block, ...frame }: { block: Kind<"rooms"> } & FrameProps) {
  return (
    <BlockFrame {...frame} title={block.title}>
      <ul className="grid gap-6 lg:grid-cols-3">
        {block.items.map((room) => (
          <li
            key={room.title}
            className="flex flex-col overflow-hidden rounded-card border border-border bg-white shadow-card"
          >
            <div className="relative aspect-[4/3]">
              <Image
                src={room.image.src}
                alt={room.image.alt}
                fill
                sizes="(min-width: 1280px) 400px, (min-width: 1024px) 33vw, 100vw"
                className="object-cover"
              />
              {room.badge ? (
                <Badge tone="primary" className="absolute top-3 left-3">
                  {room.badge}
                </Badge>
              ) : null}
            </div>
            <div className="flex flex-1 flex-col gap-3 p-6">
              <h3 className="font-heading text-xl font-bold text-navy">{room.title}</h3>
              {room.subtitle ? (
                <p className="font-heading font-semibold text-primary">{room.subtitle}</p>
              ) : null}
              <p className="text-sm leading-relaxed text-ink-muted">{room.description}</p>
              <ul className="flex flex-wrap gap-1.5">
                {room.features.map((feature) => (
                  <li
                    key={feature}
                    className="rounded-full bg-brand-50 px-3 py-1 text-xs font-semibold text-brand-700"
                  >
                    {feature}
                  </li>
                ))}
              </ul>
              {room.cta ? (
                <div className="mt-auto pt-2">
                  <BlockCta cta={room.cta} />
                </div>
              ) : null}
            </div>
          </li>
        ))}
      </ul>
    </BlockFrame>
  );
}

export function AccordionBlock({ block, ...frame }: { block: Kind<"accordion"> } & FrameProps) {
  return (
    <BlockFrame {...frame} title={block.title} body={block.body}>
      <Accordion>
        {block.items.map((item) => (
          <AccordionItem key={item.title} id={slugify(item.title)} title={item.title}>
            {item.subtitle ? (
              <p className="font-heading font-semibold text-primary">{item.subtitle}</p>
            ) : null}
            {item.body.map((paragraph) => (
              <p key={paragraph.slice(0, 40)}>{paragraph}</p>
            ))}
            {item.items && item.items.length > 0 ? (
              <ul className="flex flex-col gap-2">
                {item.items.map((entry) => (
                  <li key={entry} className="flex items-start gap-3">
                    <span
                      aria-hidden="true"
                      className="mt-2 size-1.5 shrink-0 rounded-full bg-primary"
                    />
                    {entry}
                  </li>
                ))}
              </ul>
            ) : null}
          </AccordionItem>
        ))}
      </Accordion>
    </BlockFrame>
  );
}

export function PlansBlock({ block, ...frame }: { block: Kind<"plans"> } & FrameProps) {
  return (
    <BlockFrame {...frame} title={block.title}>
      <ul className="grid gap-6 lg:grid-cols-2">
        {block.items.map((plan) => (
          <li
            key={plan.name}
            className="flex flex-col gap-4 rounded-card border border-border bg-white p-6 shadow-card"
          >
            <h3 className="font-heading text-xl font-bold text-navy">{plan.name}</h3>
            <p className="text-sm leading-relaxed text-ink-muted">{plan.description}</p>
            <p className="font-heading text-3xl font-extrabold text-primary">{plan.price}</p>
            <div className="flex flex-col gap-2">
              <p className="font-heading font-bold text-navy">Incluye</p>
              <ul className="flex flex-col gap-2 text-sm text-ink-muted">
                {plan.includes.map((item) => (
                  <li key={item} className="flex items-start gap-2">
                    <Check
                      aria-hidden="true"
                      className="mt-0.5 size-4 shrink-0 text-health-strong"
                    />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </li>
        ))}
      </ul>
    </BlockFrame>
  );
}

export function ComparisonBlock({ block, ...frame }: { block: Kind<"comparison"> } & FrameProps) {
  return (
    <BlockFrame {...frame} title={block.title}>
      <div className="overflow-x-auto">
        <table className="w-full min-w-xl border-collapse text-sm">
          <thead>
            <tr className="border-b border-border">
              <th scope="col" className="p-3 text-left font-heading text-navy">
                {block.rowHeader ?? "Característica"}
              </th>
              {block.columns.map((column) => (
                <th key={column} scope="col" className="p-3 text-center font-heading text-navy">
                  {column}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row) => (
              <tr key={row.feature} className="border-b border-border/60">
                <th scope="row" className="p-3 text-left font-normal text-ink-muted">
                  {row.feature}
                </th>
                {row.values.map((value, index) => (
                  <td
                    key={`${row.feature}-${block.columns[index] ?? index}`}
                    className="p-3 text-center text-ink-muted"
                  >
                    <ComparisonValue value={value} />
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </BlockFrame>
  );
}
