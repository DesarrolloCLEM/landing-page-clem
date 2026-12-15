import Link from "next/link";
import type { ReactNode } from "react";

import { Container, CtaBand, MediaSplit, Section } from "@/components/layout";
import {
  HighlightBlock,
  IconCardGrid,
  MosaicGallery,
  ProcessSteps,
  SignalList,
  Text,
} from "@/components/ui";
import { cn } from "@/lib/cn";
import { iconFor } from "@/lib/icons";
import { getImageSize } from "@/lib/server/image-size";

import {
  composeBlocks,
  extractHero,
  type PortfolioHeroSource,
  type PortfolioUnit,
} from "../lib/compose-blocks";
import type { ImageRef, PortfolioPageContent } from "../types";
import { BlockCta, BlockFrame, type Tone } from "./block-parts";
import {
  AccordionBlock,
  PhotoCardsBlock,
  PlansBlock,
  RoomsBlock,
  StatsBlock,
} from "./detail-blocks";
import { ComparisonBlock } from "./comparison-block";
import { GroupsBlock } from "./groups-block";
import { PageHero } from "./page-hero";

type SplitUnit = Extract<PortfolioUnit, { kind: "split" }>;
type HighlightUnit = Extract<PortfolioUnit, { kind: "highlight" }>;
type BlockUnit = Extract<PortfolioUnit, { kind: "block" }>;

type PageSection =
  | { kind: "splits"; items: SplitUnit[] }
  | { kind: "highlights"; items: HighlightUnit[] }
  | { kind: "unit"; unit: Exclude<PortfolioUnit, SplitUnit | HighlightUnit> };

// A photo beside the text is shown at about 600 px, so 1200 px is its retina size. Between the
// two limits the photo is shown smaller (half its width at most) instead of being dropped.
const FULL_SPLIT_PHOTO_WIDTH = 1000;
const MIN_SPLIT_PHOTO_WIDTH = 700;
// Gallery cells are smaller, so only the thumbnails that are clearly too small are left out.
const MIN_GALLERY_PHOTO_WIDTH = 600;
// Above this ratio a photo is a tinted strip, not a photo.
const MAX_PHOTO_RATIO = 2.4;

/** Consecutive splits share one section, and so do consecutive highlights. */
function groupUnits(units: PortfolioUnit[]): PageSection[] {
  const sections: PageSection[] = [];
  for (const unit of units) {
    const last = sections.at(-1);
    if (unit.kind === "split") {
      if (last?.kind === "splits") last.items.push(unit);
      else sections.push({ kind: "splits", items: [unit] });
    } else if (unit.kind === "highlight") {
      if (last?.kind === "highlights") last.items.push(unit);
      else sections.push({ kind: "highlights", items: [unit] });
    } else {
      sections.push({ kind: "unit", unit });
    }
  }
  return sections;
}

function isSharpEnough(image: ImageRef, minWidth: number) {
  const size = getImageSize(image.src);
  if (!size) return false;
  return size.width >= minWidth && size.width / size.height <= MAX_PHOTO_RATIO;
}

/** Width in CSS px for a photo too small to fill its column; `undefined` when it fits. */
function narrowWidth(image: ImageRef | undefined) {
  const size = image ? getImageSize(image.src) : null;
  return size && size.width < FULL_SPLIT_PHOTO_WIDTH ? Math.floor(size.width / 2) : undefined;
}

/** Proportion of a photo shown uncropped (width / height); `undefined` when its size is unknown. */
function naturalRatio(image: ImageRef | undefined) {
  const size = image ? getImageSize(image.src) : null;
  return size ? size.width / size.height : undefined;
}

function SplitsSection({ items, tone }: { items: SplitUnit[]; tone: Tone }) {
  const images = items.map((item) =>
    item.image && isSharpEnough(item.image, MIN_SPLIT_PHOTO_WIDTH) ? item.image : undefined,
  );
  return (
    <Section tone={tone} spacing="compact">
      <Container
        className={cn(
          images.some(Boolean)
            ? "flex flex-col gap-12 lg:gap-16"
            : // Without photos the texts sit in two columns instead of a thin strip on the left.
              "grid gap-10 lg:grid-cols-2 lg:gap-x-16 lg:gap-y-12 lg:[&>*:last-child:nth-child(odd)]:col-span-2",
        )}
      >
        {items.map((item, index) => {
          const image = images[index];
          // The photos alternate sides unless the data says otherwise.
          const photosBefore = images.slice(0, index).filter(Boolean).length;
          const reverse = image ? (item.reverse ?? photosBefore % 2 === 1) : false;
          return (
            <MediaSplit
              key={`${index}-${item.title}`}
              title={item.title}
              eyebrow={item.eyebrow}
              image={image}
              mediaWidth={narrowWidth(image)}
              // A small photo shown at half its width keeps its own proportion: cropping it to
              // 4:3 would upscale it again and blur it.
              mediaRatio={item.naturalRatio || narrowWidth(image) ? naturalRatio(image) : undefined}
              icon={iconFor(item.title, index)}
              reverse={reverse}
            >
              {item.body.map((paragraph) => (
                <p key={paragraph.slice(0, 40)}>{paragraph}</p>
              ))}
              {item.cta ? <BlockCta cta={item.cta} /> : null}
            </MediaSplit>
          );
        })}
      </Container>
    </Section>
  );
}

function CardsBlock({
  block,
  tone,
  id,
}: {
  block: Extract<BlockUnit["block"], { kind: "cards" }>;
  tone: Tone;
  id: string;
}) {
  return (
    <BlockFrame tone={tone} id={id} title={block.title} body={block.body}>
      <IconCardGrid
        titleAs={block.title ? "h3" : "h2"}
        items={block.items.map((item, index) => ({
          title: item.href ? (
            <Link href={item.href} className="text-emphasis underline-offset-4 hover:underline">
              {item.title}
            </Link>
          ) : (
            item.title
          ),
          description: item.body,
          icon: iconFor(item.title, index),
        }))}
      />
    </BlockFrame>
  );
}

function BlockUnitView({
  block,
  tone,
  id,
}: {
  block: BlockUnit["block"];
  tone: Tone;
  id: string;
}): ReactNode {
  const frame = { tone, id };
  switch (block.kind) {
    case "cards":
      return <CardsBlock block={block} {...frame} />;
    case "bullets":
      return (
        <BlockFrame {...frame} title={block.title}>
          <SignalList items={block.items.map((label) => ({ label }))} />
        </BlockFrame>
      );
    case "gallery": {
      const images = block.images.filter((image) => {
        const size = getImageSize(image.src);
        return !size || size.width >= MIN_GALLERY_PHOTO_WIDTH;
      });
      if (images.length === 0) return null;
      return (
        <BlockFrame {...frame} title={block.title} body={block.body}>
          <MosaicGallery images={images} />
        </BlockFrame>
      );
    }
    case "stats":
      return <StatsBlock block={block} {...frame} />;
    case "groups":
      return <GroupsBlock block={block} {...frame} />;
    case "photoCards":
      return <PhotoCardsBlock block={block} {...frame} />;
    case "rooms":
      return <RoomsBlock block={block} {...frame} />;
    case "accordion":
      return <AccordionBlock block={block} {...frame} />;
    case "plans":
      return <PlansBlock block={block} {...frame} />;
    case "comparison":
      return <ComparisonBlock block={block} {...frame} />;
  }
}

function UnitView({
  unit,
  tone,
  id,
}: {
  unit: Extract<PageSection, { kind: "unit" }>;
  tone: Tone;
  id: string;
}) {
  const current = unit.unit;
  switch (current.kind) {
    case "prose":
      return (
        <Section tone={tone} spacing="compact">
          <Container className="flex flex-col gap-4">
            {current.body.map((paragraph) => (
              <Text key={paragraph.slice(0, 40)} size="lead" tone="muted" className="max-w-3xl">
                {paragraph}
              </Text>
            ))}
          </Container>
        </Section>
      );
    case "callout":
      return (
        <BlockFrame tone={tone} id={id} title={current.heading}>
          <HighlightBlock
            titleAs={current.heading ? "h3" : "h2"}
            icon={iconFor(current.title)}
            title={current.title}
            description={current.body}
          />
        </BlockFrame>
      );
    case "steps":
      return (
        <BlockFrame tone={tone} id={id} title={current.title} body={current.body}>
          <ProcessSteps
            titleAs={current.title ? "h3" : "h2"}
            steps={current.items.map((step) => ({ title: step.title, description: step.body }))}
          />
        </BlockFrame>
      );
    case "block":
      return <BlockUnitView block={current.block} tone={tone} id={id} />;
    case "closing":
      return <CtaBand title={current.title} description={current.body} />;
  }
}

function Lead({ hero, tone }: { hero: PortfolioHeroSource; tone: Tone }) {
  return (
    <Section tone={tone} spacing="compact">
      <Container className="flex flex-col gap-4">
        {hero.lead.map((paragraph) => (
          <Text key={paragraph.slice(0, 40)} size="lead" tone="muted" className="max-w-3xl">
            {paragraph}
          </Text>
        ))}
      </Container>
    </Section>
  );
}

/** Hero plus the content of a portfolio page, built with the blocks shared with the main site. */
export function PortfolioBlocks({ page }: { page: PortfolioPageContent }) {
  const { hero, rest } = extractHero(page);
  const sections = groupUnits(composeBlocks(rest));

  // The backgrounds alternate white and gray; the hero is gray, so the content starts on white.
  // The closing band paints its own background and does not count.
  const tones = sections.map((section, index): Tone => {
    const before = sections
      .slice(0, index)
      .filter((other) => !(other.kind === "unit" && other.unit.kind === "closing")).length;
    return (before + (hero.lead.length > 0 ? 1 : 0)) % 2 === 0 ? "white" : "surface";
  });

  return (
    <>
      <PageHero hero={hero} />
      {hero.lead.length > 0 && <Lead hero={hero} tone="white" />}
      {sections.map((section, index) => {
        const key = `${index}-${section.kind}`;
        if (section.kind === "splits") {
          return <SplitsSection key={key} items={section.items} tone={tones[index]} />;
        }
        if (section.kind === "highlights") {
          return (
            <Section key={key} tone={tones[index]} spacing="compact">
              <Container className="flex flex-col gap-6">
                {section.items.map((item) => (
                  <HighlightBlock key={item.title} icon={iconFor(item.title)} title={item.title} />
                ))}
              </Container>
            </Section>
          );
        }
        return section.unit.kind === "closing" ? (
          <UnitView key={key} unit={section} tone="white" id={`block-${index}`} />
        ) : (
          <UnitView key={key} unit={section} tone={tones[index]} id={`block-${index}`} />
        );
      })}
    </>
  );
}
