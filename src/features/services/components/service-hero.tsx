import { CalendarCheck, Clock, Phone } from "lucide-react";
import Link from "next/link";
import { createElement } from "react";

import { Container, PageHeader, PhotoHero, Section } from "@/components/layout";
import {
  Badge,
  Breadcrumbs,
  buttonVariants,
  Eyebrow,
  Heading,
  IconBox,
  Text,
} from "@/components/ui";
import { appointmentLink } from "@/config/navigation";
import { breadcrumbsFor, type ServiceEntry } from "@/config/services";
import { contact } from "@/config/site";
import { cn } from "@/lib/cn";
import { transitionName } from "@/lib/transition-name";

import { type HeroKind } from "../lib/hero-kind";
import { iconFor } from "../lib/icons";

export type HeroFact = { value: string; label: string };

type ServiceHeroProps = {
  entry: ServiceEntry;
  kind: HeroKind;
  /** Data bar of the photo hero. */
  facts?: HeroFact[];
};

/** Call-to-action buttons; on the photo hero they sit on a dark veil, so they invert. */
function HeroActions({ entry, onPhoto }: { entry: ServiceEntry; onPhoto: boolean }) {
  return (
    <>
      {entry.emergency && (
        <a
          href={contact.emergencyPhone.href}
          className={buttonVariants({ variant: "emergency", size: "lg" })}
        >
          <Phone aria-hidden="true" />
          Llamar a urgencias
        </a>
      )}
      <Link
        href={appointmentLink.href}
        className={buttonVariants({
          variant: onPhoto ? "inverse" : entry.emergency ? "secondary" : "primary",
          size: "lg",
        })}
      >
        <CalendarCheck aria-hidden="true" />
        Agendar cita
      </Link>
      {entry.emergency && (
        <Badge tone="emergency" className="self-start sm:self-center">
          <Clock aria-hidden="true" className="size-4" />
          Atención 24 horas
        </Badge>
      )}
    </>
  );
}

/** Picks the hero by the width of the photo: full-width photo, split, or typographic. */
export function ServiceHero({ entry, kind, facts }: ServiceHeroProps) {
  const [lead] = entry.intro;
  const description = lead ?? entry.summary;
  const eyebrow = entry.area ?? entry.tagline;
  const breadcrumbs = breadcrumbsFor(entry);

  if (kind === "photo") {
    return (
      <PhotoHero
        eyebrow={eyebrow}
        title={entry.title}
        description={description}
        breadcrumbs={breadcrumbs}
        image={entry.image}
        facts={facts?.map((fact) => ({ ...fact, icon: iconFor(fact.label) }))}
        actions={
          // The default outline is `primary`, which has no contrast on the ink veil.
          <div className="contents [&_a:focus-visible]:outline-white">
            <HeroActions entry={entry} onPhoto />
          </div>
        }
      />
    );
  }

  if (kind === "split") {
    return (
      <PageHeader
        eyebrow={eyebrow}
        title={entry.title}
        description={description}
        image={{ ...entry.image, transitionName: transitionName(entry.href) }}
        breadcrumbs={breadcrumbs}
      >
        <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <HeroActions entry={entry} onPhoto={false} />
        </div>
      </PageHeader>
    );
  }

  return (
    <Section tone="surface" spacing="compact" aria-labelledby="page-title">
      <Container className="grid items-center gap-8 lg:grid-cols-[1fr_auto] lg:gap-16">
        <div className="flex flex-col gap-5">
          <Breadcrumbs items={breadcrumbs} />
          <div className="flex flex-col gap-3">
            {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
            <Heading as="h1" id="page-title" size="xl">
              {entry.title}
            </Heading>
            <Text size="lead" tone="muted" className="max-w-2xl">
              {description}
            </Text>
          </div>
          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <HeroActions entry={entry} onPhoto={false} />
          </div>
        </div>
        <div
          aria-hidden="true"
          className={cn(
            "hidden size-56 items-center justify-center rounded-full bg-brand-50 lg:flex",
          )}
        >
          <IconBox size="xl" className="size-32 bg-white shadow-card [&_svg]:size-16">
            {createElement(iconFor(entry.title))}
          </IconBox>
        </div>
      </Container>
    </Section>
  );
}
