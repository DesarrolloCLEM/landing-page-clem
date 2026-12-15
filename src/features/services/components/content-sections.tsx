import { TriangleAlert } from "lucide-react";
import { createElement } from "react";

import { Container, Section } from "@/components/layout";
import { Heading, HighlightBlock, IconBox, Text } from "@/components/ui";

import type { ContentSection } from "@/config/services";
import { iconFor } from "../lib/icons";
import { SectionBody } from "./section-body";

type Tone = "white" | "surface" | "brand";

// Rhythm of backgrounds: white, gray and soft blue. Sections that carry their own soft-blue
// panel (the icon of a split, a highlight block) skip the blue so the panel stays visible.
const toneCycle: Tone[] = ["white", "surface", "brand"];
const toneClass: Record<Tone, string | undefined> = {
  white: undefined,
  surface: undefined,
  brand: "bg-brand-50",
};

const alertSectionId = /cuando|senales|alerta|acudir/;

function toneFor(position: number, hasOwnPanel: boolean): Tone {
  const tone = toneCycle[position % toneCycle.length];
  return hasOwnPanel && tone === "brand" ? "surface" : tone;
}

/** Prose-only section: the data has no photo for it, so it carries an icon, not a stock image. */
function ProseSection({ section, emergency }: { section: ContentSection; emergency: boolean }) {
  const paragraphs = section.intro ?? [];

  if (alertSectionId.test(section.id)) {
    return (
      <HighlightBlock
        tone={emergency ? "emergency" : "brand"}
        icon={TriangleAlert}
        title={section.title}
        description={
          <span className="flex flex-col gap-3">
            {paragraphs.map((paragraph) => (
              <span key={paragraph.slice(0, 32)}>{paragraph}</span>
            ))}
          </span>
        }
      />
    );
  }

  return (
    <div className="flex flex-col gap-5 sm:flex-row sm:gap-8">
      <IconBox size="lg" className="sm:mt-1">
        {createElement(iconFor(section.title))}
      </IconBox>
      <div className="flex max-w-3xl flex-col gap-3">
        <Heading as="h2" size="lg">
          {section.title}
        </Heading>
        <div className="flex flex-col gap-3 text-base leading-relaxed text-muted">
          {paragraphs.map((paragraph) => (
            <p key={paragraph.slice(0, 32)}>{paragraph}</p>
          ))}
        </div>
      </div>
    </div>
  );
}

/** Renders the content sections of a service with the shared blocks, rotating backgrounds. */
export function ContentSections({
  sections,
  emergency = false,
  startTone = 0,
}: {
  sections: ContentSection[];
  /** Uses the emergency tone for the "when to go" alert. */
  emergency?: boolean;
  startTone?: number;
}) {
  return sections.map((section, index) => {
    const titleId = `${section.id}-title`;
    const isProse = !section.items || section.items.length === 0;
    const tone = toneFor(index + startTone, isProse);

    if (isProse) {
      return (
        <Section
          key={section.id}
          id={section.id}
          tone={tone === "brand" ? "surface" : tone}
          spacing="compact"
          aria-label={section.title}
        >
          <Container>
            <ProseSection section={section} emergency={emergency} />
          </Container>
        </Section>
      );
    }

    return (
      <Section
        key={section.id}
        id={section.id}
        tone={tone === "brand" ? "white" : tone}
        className={toneClass[tone]}
        spacing="compact"
        aria-labelledby={titleId}
      >
        <Container className="flex flex-col gap-6">
          <Heading as="h2" id={titleId} size="lg" className="motion-reveal">
            {section.title}
          </Heading>
          {section.intro?.map((paragraph) => (
            <Text key={paragraph.slice(0, 32)} size="lead" tone="muted" className="max-w-3xl">
              {paragraph}
            </Text>
          ))}
          <SectionBody section={section} />
          {section.outro?.map((paragraph) => (
            <Text key={paragraph.slice(0, 32)} tone="muted" className="max-w-3xl">
              {paragraph}
            </Text>
          ))}
        </Container>
      </Section>
    );
  });
}
