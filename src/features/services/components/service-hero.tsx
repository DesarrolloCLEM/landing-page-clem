import { CalendarCheck, Clock, Phone } from "lucide-react";
import Link from "next/link";

import { PageHeader, PhotoHero, TypeHero } from "@/components/layout";
import { Badge, buttonVariants } from "@/components/ui";
import { appointmentLink } from "@/config/navigation";
import { breadcrumbsFor, type ServiceEntry } from "@/config/services";
import { contact } from "@/config/site";
import { transitionName } from "@/lib/transition-name";

import { type HeroKind } from "@/lib/hero-kind";
import { iconFor } from "@/lib/icons";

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
    <TypeHero
      eyebrow={eyebrow}
      title={entry.title}
      description={description}
      breadcrumbs={breadcrumbs}
      icon={iconFor(entry.title)}
      actions={<HeroActions entry={entry} onPhoto={false} />}
    />
  );
}
