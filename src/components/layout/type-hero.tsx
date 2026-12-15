import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { Breadcrumbs, type BreadcrumbItem, Eyebrow, Heading, IconBox, Text } from "@/components/ui";

import { Container } from "./container";
import { Section } from "./section";

export type TypeHeroProps = {
  title: ReactNode;
  titleId?: string;
  eyebrow?: ReactNode;
  description?: ReactNode;
  breadcrumbs?: BreadcrumbItem[];
  /** Call-to-action buttons under the description. */
  actions?: ReactNode;
  /** Large decorative icon on the right from `lg`. */
  icon: LucideIcon;
  className?: string;
};

/** Typographic hero for pages with no usable photo: the title and a large icon on soft blue. */
export function TypeHero({
  title,
  titleId = "page-title",
  eyebrow,
  description,
  breadcrumbs,
  actions,
  icon: Icon,
  className,
}: TypeHeroProps) {
  return (
    <Section tone="surface" spacing="compact" aria-labelledby={titleId} className={className}>
      <Container className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="flex flex-col gap-5">
          {breadcrumbs && <Breadcrumbs items={breadcrumbs} />}
          <div className="flex flex-col gap-3">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <Heading as="h1" id={titleId} size="xl">
              {title}
            </Heading>
            {description && (
              <Text size="lead" tone="muted" className="max-w-2xl">
                {description}
              </Text>
            )}
          </div>
          {actions && <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">{actions}</div>}
        </div>
        <div
          aria-hidden="true"
          className="hidden size-56 items-center justify-center rounded-full bg-brand-50 lg:flex"
        >
          <IconBox size="xl" className="size-32 bg-white shadow-card [&_svg]:size-16">
            <Icon />
          </IconBox>
        </div>
      </Container>
    </Section>
  );
}
