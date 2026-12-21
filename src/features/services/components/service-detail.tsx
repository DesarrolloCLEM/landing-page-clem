import type { ReactNode } from "react";

import { Container, CtaBand, Section } from "@/components/layout";
import { Heading, JsonLd, MosaicGallery, Text } from "@/components/ui";
import { breadcrumbsFor, relatedServices, type ServiceEntry } from "@/config/services";
import { contact } from "@/config/site";
import { breadcrumbStructuredData, serviceStructuredData } from "@/config/structured-data";
import { heroKind } from "@/lib/hero-kind";
import { getImageSize } from "@/lib/server/image-size";
import { ContentSections } from "./content-sections";
import { PlansSection } from "./plans-section";
import { RelatedServices } from "./related-services";
import { ServiceHero, type HeroFact } from "./service-hero";

export type ServiceDetailProps = {
  entry: ServiceEntry;
  /** Extra blocks rendered after the content sections (room options, comparison...). */
  children?: ReactNode;
};

// A `stats` section short enough to read in a data bar moves to the hero.
const MAX_FACT_LABEL_LENGTH = 60;

function pickFacts(entry: ServiceEntry): { facts?: HeroFact[]; liftedSectionId?: string } {
  if (entry.facts && entry.facts.length > 0) return { facts: entry.facts };

  const stats = entry.sections.find(
    (section) =>
      section.layout === "stats" &&
      section.items &&
      section.items.length >= 2 &&
      section.items.length <= 4 &&
      section.items.every((item) => (item.description?.length ?? 0) <= MAX_FACT_LABEL_LENGTH),
  );
  if (!stats?.items) return {};
  return {
    facts: stats.items.map((item) => ({ value: item.title, label: item.description ?? "" })),
    liftedSectionId: stats.id,
  };
}

export function ServiceDetail({ entry, children }: ServiceDetailProps) {
  const [, ...rest] = entry.intro;
  const related = relatedServices(entry);
  const kind = heroKind(getImageSize(entry.image.src)?.width ?? null);

  // Only the photo hero has a data bar; elsewhere the stats stay as a section.
  const { facts, liftedSectionId } = kind === "photo" ? pickFacts(entry) : {};
  const sections = liftedSectionId
    ? entry.sections.filter((section) => section.id !== liftedSectionId)
    : entry.sections;

  return (
    <>
      <JsonLd data={breadcrumbStructuredData(breadcrumbsFor(entry))} />
      <JsonLd
        data={serviceStructuredData({
          name: entry.title,
          description: entry.summary,
          path: entry.href,
          image: entry.image.src,
        })}
      />
      <ServiceHero entry={entry} kind={kind} facts={facts} />

      {rest.length > 0 && (
        <Section spacing="compact" aria-label={`Sobre ${entry.title}`}>
          <Container className="flex flex-col gap-4">
            {rest.map((paragraph) => (
              <Text key={paragraph.slice(0, 32)} size="lead" tone="muted" className="max-w-3xl">
                {paragraph}
              </Text>
            ))}
          </Container>
        </Section>
      )}

      <ContentSections
        sections={sections}
        emergency={entry.emergency}
        startTone={rest.length > 0 ? 1 : 0}
      />

      {children}

      {entry.plans && <PlansSection plans={entry.plans} />}

      {entry.gallery && entry.gallery.length > 0 && (
        <Section tone="surface" spacing="compact" aria-labelledby="gallery-title">
          <Container className="flex flex-col gap-6">
            <Heading as="h2" id="gallery-title" size="lg">
              Conoce nuestros espacios
            </Heading>
            <MosaicGallery images={entry.gallery} />
          </Container>
        </Section>
      )}

      <RelatedServices
        items={related}
        usedSrcs={[entry.image.src, ...(entry.gallery ?? []).map((photo) => photo.src)]}
      />

      <CtaBand
        title={entry.closing?.title}
        description={
          entry.emergency
            ? `Urgencias atiende las 24 horas. Llámanos al ${contact.emergencyPhone.label} o acércate a la Calle 12 # 4-58.`
            : entry.closing?.description || undefined
        }
      />
    </>
  );
}
