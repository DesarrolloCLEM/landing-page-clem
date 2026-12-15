import type { LucideIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { Breadcrumbs, type BreadcrumbItem, Eyebrow, Heading, Text } from "@/components/ui";
import { cn } from "@/lib/cn";

import { Container } from "./container";

export type PhotoHeroFact = { icon: LucideIcon; value: string; label: string };

export type PhotoHeroProps = {
  title: ReactNode;
  /** Id of the heading; the section is labelled by it. */
  titleId?: string;
  /** Only the catalog renders it as h2; pages keep the default h1. */
  titleAs?: "h1" | "h2";
  eyebrow?: ReactNode;
  description?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  /** Call-to-action buttons under the description. */
  actions?: ReactNode;
  /** Wide photo (1600 px or more) with its description; it is the page's LCP image. */
  image: { src: string | StaticImageData; alt: string };
  /** Focal point of the photo (CSS `object-position`), such as "center 70%". Defaults to the center. */
  objectPosition?: string;
  /** Key facts shown in a bar under the photo. */
  facts?: PhotoHeroFact[];
  className?: string;
};

/**
 * Hero with a full-width photo. The veil is the same ink gradient as the home hero, so white
 * text keeps AA contrast over any photo (ink/75 is the minimum behind the text).
 */
export function PhotoHero({
  title,
  titleId = "page-title",
  titleAs = "h1",
  eyebrow,
  description,
  breadcrumbs,
  actions,
  image,
  objectPosition,
  facts,
  className,
}: PhotoHeroProps) {
  return (
    <section aria-labelledby={titleId} className={cn("bg-ink", className)}>
      <div className="relative isolate overflow-hidden">
        <Image
          src={image.src}
          alt={image.alt}
          fill
          preload
          quality={90}
          // The veil hides detail, so on large screens a 1x file is enough (the spec asks for a
          // factor of 0.5 or more behind a veil): 50vw makes DPR 2 request the CSS width, not 2x.
          sizes="(min-width: 1024px) 50vw, 100vw"
          style={objectPosition ? { objectPosition } : undefined}
          className="-z-20 object-cover"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 -z-10 bg-ink/75 lg:bg-transparent lg:bg-linear-to-r lg:from-ink/85 lg:via-ink/75 lg:via-65% lg:to-ink/10"
        />
        {/* Dark-surface text tokens, as in Section's dark tones: they also reach the breadcrumbs. */}
        <Container className="flex min-h-[26.25rem] flex-col justify-center gap-5 py-12 text-foreground [--color-emphasis:white] [--color-foreground:white] [--color-heading:white] [--color-muted:var(--color-brand-100)] sm:min-h-[30rem] lg:min-h-[36rem] lg:py-16">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <div className="flex max-w-2xl flex-col gap-3">
            {eyebrow && <Eyebrow className="text-sky-accent">{eyebrow}</Eyebrow>}
            <Heading as={titleAs} id={titleId} size="display">
              {title}
            </Heading>
            {description && (
              <Text size="lead" className="text-brand-100">
                {description}
              </Text>
            )}
          </div>
          {actions && (
            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:flex-wrap">{actions}</div>
          )}
        </Container>
      </div>
      {facts && facts.length > 0 && (
        <div className="bg-primary text-white">
          <Container>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-5 py-5 lg:auto-cols-fr lg:grid-flow-col">
              {facts.map((fact) => (
                <li key={fact.label} className="flex items-center gap-3">
                  <fact.icon aria-hidden="true" className="size-7 shrink-0 text-sky-accent" />
                  <span className="flex flex-col">
                    <span className="font-heading text-lg leading-tight font-extrabold sm:text-xl">
                      {fact.value}
                    </span>
                    <span className="text-xs text-brand-100 sm:text-sm">{fact.label}</span>
                  </span>
                </li>
              ))}
            </ul>
          </Container>
        </div>
      )}
    </section>
  );
}
