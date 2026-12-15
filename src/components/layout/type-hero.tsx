import type { LucideIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { Breadcrumbs, type BreadcrumbItem, Eyebrow, Heading, Text } from "@/components/ui";

import { Container } from "./container";
import { Section } from "./section";

export type TypeHeroProps = {
  title: ReactNode;
  titleId?: string;
  eyebrow?: ReactNode;
  description?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  /** Short list of what the page covers (conditions, subspecialties), shown as chips. */
  chips?: string[];
  /** Call-to-action buttons under the description. */
  actions?: ReactNode;
  /** Large white icon of the brand panel. */
  icon: LucideIcon;
  /** Photo that takes the place of the brand panel; use it only when it is sharp at about 540 px. */
  image?: { src: string | StaticImageData; alt: string };
  className?: string;
};

/**
 * Typographic hero for pages with no usable photo: the copy on the left and a decorative brand
 * panel (primary to navy gradient, big white icon and soft circles) on the right.
 */
export function TypeHero({
  title,
  titleId = "page-title",
  eyebrow,
  description,
  breadcrumbs,
  chips,
  actions,
  icon: Icon,
  image,
  className,
}: TypeHeroProps) {
  return (
    <Section tone="surface" spacing="compact" aria-labelledby={titleId} className={className}>
      <Container className="grid items-center gap-8 lg:min-h-[26rem] lg:grid-cols-[minmax(0,1.15fr)_minmax(0,1fr)] lg:gap-14">
        <div className="flex flex-col gap-6">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <div className="flex flex-col gap-4">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <Heading as="h1" id={titleId} size="xl" className="sm:text-5xl">
              {title}
            </Heading>
            {description && (
              <Text size="lead" tone="muted" className="max-w-2xl">
                {description}
              </Text>
            )}
          </div>
          {chips && chips.length > 0 && (
            <ul className="flex flex-wrap gap-2">
              {chips.map((chip) => (
                <li
                  key={chip}
                  className="rounded-full border border-brand-100 bg-white px-4 py-2 text-[0.9375rem] font-semibold text-navy shadow-card"
                >
                  {chip}
                </li>
              ))}
            </ul>
          )}
          {actions && <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
        </div>
        {image ? (
          <div className="relative h-60 overflow-hidden rounded-[2rem] bg-brand-50 shadow-card-hover sm:h-80 lg:h-full lg:min-h-96 lg:rounded-[2.5rem]">
            <Image
              src={image.src}
              alt={image.alt}
              fill
              preload
              sizes="(min-width: 1280px) 560px, (min-width: 1024px) 45vw, 100vw"
              className="object-cover"
            />
          </div>
        ) : (
          <div
            aria-hidden="true"
            className="relative isolate flex h-44 items-center justify-center overflow-hidden rounded-[2rem] bg-linear-to-br from-primary to-navy shadow-card-hover sm:h-56 lg:h-full lg:min-h-80 lg:rounded-[2.5rem]"
          >
            <span className="absolute -top-16 -right-16 -z-10 size-56 rounded-full bg-white/10 lg:size-72" />
            <span className="absolute -bottom-20 -left-10 -z-10 size-52 rounded-full bg-sky-accent/20 lg:size-64" />
            <span className="absolute top-8 left-10 -z-10 size-10 rounded-full bg-white/10" />
            <span className="flex size-24 items-center justify-center rounded-[1.75rem] bg-white/15 ring-1 ring-white/30 backdrop-blur-sm sm:size-28 lg:size-40 lg:rounded-[2.5rem]">
              <Icon className="size-12 text-white sm:size-14 lg:size-20" strokeWidth={1.5} />
            </span>
          </div>
        )}
      </Container>
    </Section>
  );
}
