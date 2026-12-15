import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { createElement } from "react";

import { Container, Section } from "@/components/layout";
import { SectionHeading } from "@/components/ui";

import { allServices } from "@/config/services";
import { iconFor } from "@/lib/icons";

type RelatedItem = { href: string; title: string; summary: string };

function RelatedMedia({ item, usedSrcs }: { item: RelatedItem; usedSrcs: string[] }) {
  const service = allServices.find((entry) => entry.href === item.href);
  // A card never repeats a photo already on the page: it takes another photo of its service,
  // and without one it falls back to the icon panel.
  const image = [service?.image, ...(service?.gallery ?? [])].find(
    (candidate) => candidate && !usedSrcs.includes(candidate.src),
  );
  if (!image) {
    // Pages outside the catalog have no photo: a soft panel keeps the cards the same height.
    return (
      <span
        aria-hidden="true"
        className="flex aspect-[16/10] items-center justify-center bg-brand-50 text-primary"
      >
        {createElement(iconFor(item.title), { className: "size-12" })}
      </span>
    );
  }
  return (
    <span className="relative block aspect-[16/10] bg-surface">
      <Image
        src={image.src}
        alt=""
        fill
        sizes="(min-width: 1280px) 384px, (min-width: 768px) 33vw, 100vw"
        className="object-cover"
      />
    </span>
  );
}

/** Photo cards of the related services: same height, and always a full row of three. */
export function RelatedServices({
  items,
  usedSrcs,
}: {
  items: RelatedItem[];
  /** Photos the current page already shows (hero and gallery), which the cards must not repeat. */
  usedSrcs: string[];
}) {
  if (items.length === 0) return null;
  return (
    <Section tone="surface" spacing="compact" aria-labelledby="related-title">
      <Container className="flex flex-col gap-6">
        <SectionHeading titleId="related-title" title="Servicios relacionados" size="md" />
        <ul className="grid gap-4 sm:gap-5 md:grid-cols-3">
          {items.map((item) => (
            <li key={item.href} className="flex">
              <Link
                href={item.href}
                className="group flex w-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card transition-shadow hover:shadow-card-hover"
              >
                <RelatedMedia item={item} usedSrcs={usedSrcs} />
                <span className="flex flex-1 flex-col gap-2 p-5">
                  <span className="flex items-center justify-between gap-2 font-heading font-bold text-navy">
                    {item.title}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                    />
                  </span>
                  <span className="line-clamp-3 text-sm text-ink-muted">{item.summary}</span>
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </Container>
    </Section>
  );
}
