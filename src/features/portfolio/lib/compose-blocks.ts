import type {
  ImageRef,
  PortfolioBlock,
  PortfolioPageContent,
  PortfolioQuickLink,
  PortfolioStepItem,
} from "../types";

type Kind<K extends PortfolioBlock["kind"]> = Extract<PortfolioBlock, { kind: K }>;
type FeatureBlock = Kind<"feature">;

/** What the hero needs: the banner photo and the page intro, already merged. */
export type PortfolioHeroSource = {
  image?: ImageRef;
  facts?: { value: string; label: string }[];
  /** Focal point of the banner photo. */
  focus?: string;
  /** Short list of what the page covers; the typographic hero shows it as chips. */
  chips?: string[];
  title: string;
  /** Summary shown in the hero. */
  description?: string;
  /** Intro paragraphs that did not fit the hero; they open the content. */
  lead: string[];
};

/** Block types the page renders as they are, with the shared blocks of the design system. */
type PassThrough = Exclude<
  PortfolioBlock,
  { kind: "banner" | "intro" | "feature" | "steps" | "closing" }
>;

export type PortfolioUnit =
  | {
      kind: "split";
      title: string;
      eyebrow?: string;
      body: string[];
      image?: ImageRef;
      cta?: PortfolioQuickLink;
      reverse?: boolean;
      naturalRatio?: boolean;
    }
  | { kind: "prose"; body: string[] }
  /** A title that stands alone, shown as a highlight instead of a bare strip. */
  | { kind: "highlight"; title: string }
  /** A block with a single card: the card becomes a highlight with its text. */
  | { kind: "callout"; heading?: string; title: string; body?: string }
  | { kind: "steps"; title?: string; body?: string; items: PortfolioStepItem[] }
  | { kind: "block"; block: PassThrough }
  | { kind: "closing"; title: string; body?: string };

type Item = { block: PortfolioBlock; paired?: boolean };

const SHORT_TITLE_MAX = 40;
const DESCRIPTION_MIN_WORDS = 6;

function isTitleOnly(block: PortfolioBlock): block is FeatureBlock & { title: string } {
  return (
    block.kind === "feature" &&
    Boolean(block.title) &&
    !block.body?.length &&
    !block.image &&
    !block.cta
  );
}

/** Some live pages wrote a description as a title-only block: a long sentence that ends in a period. */
function looksLikeDescription(text: string) {
  const clean = text.trim();
  return clean.endsWith(".") && clean.split(/\s+/).length >= DESCRIPTION_MIN_WORDS;
}

type Headable = Kind<
  "cards" | "bullets" | "stats" | "groups" | "gallery" | "photoCards" | "accordion" | "steps"
>;

/** Blocks without a title: they take the heading of a title-only block that comes right before. */
function takesHeading(block: PortfolioBlock): block is Headable {
  switch (block.kind) {
    case "cards":
    case "bullets":
    case "stats":
    case "groups":
    case "gallery":
    case "photoCards":
    case "accordion":
    case "steps":
      return !block.title;
    default:
      return false;
  }
}

const CHIPS_MIN = 3;
const CHIPS_MAX = 8;
const CHIP_MAX_LENGTH = 40;
const CHIPS_TITLE = /condicion|subespecialidad|trata/i;

/**
 * Short list of what the page covers: the first card block whose items are all brief titles
 * without a link, either bare or under a heading that says it lists conditions or treatments.
 */
function findChips(blocks: PortfolioBlock[]): string[] | undefined {
  const block = blocks.find(
    (candidate): candidate is Kind<"cards"> =>
      candidate.kind === "cards" &&
      candidate.items.length >= CHIPS_MIN &&
      candidate.items.length <= CHIPS_MAX &&
      candidate.items.every((item) => !item.href && item.title.length <= CHIP_MAX_LENGTH) &&
      (candidate.items.every((item) => !item.body) || CHIPS_TITLE.test(candidate.title ?? "")),
  );
  return block?.items.map((item) => item.title);
}

export function extractHero(page: PortfolioPageContent): {
  hero: PortfolioHeroSource;
  rest: PortfolioBlock[];
} {
  const banner = page.blocks.find((block) => block.kind === "banner");
  const intro = page.blocks.find((block) => block.kind === "intro");
  const introIndex = intro ? page.blocks.indexOf(intro) : 0;

  // Some pages put the opening paragraph in an untitled block before the intro.
  const leadBlocks = page.blocks
    .slice(0, introIndex)
    .filter(
      (block): block is FeatureBlock => block.kind === "feature" && !block.title && !block.image,
    );
  const paragraphs = [...leadBlocks.flatMap((block) => block.body ?? []), ...(intro?.body ?? [])];
  const description = intro?.subtitle ?? paragraphs[0];
  const lead = intro?.subtitle ? paragraphs : paragraphs.slice(1);

  return {
    hero: {
      image: banner?.image,
      facts: banner?.facts,
      focus: banner?.focus,
      chips: findChips(page.blocks),
      title: intro?.title ?? page.title,
      description,
      lead,
    },
    rest: page.blocks.filter(
      (block) =>
        block.kind !== "banner" &&
        block !== intro &&
        !(block.kind === "feature" && leadBlocks.includes(block)),
    ),
  };
}

/** Joins a title-only block with the description block that follows it. */
function pairTitles(blocks: PortfolioBlock[]): Item[] {
  const items: Item[] = [];
  for (let i = 0; i < blocks.length; i += 1) {
    const block = blocks[i];
    const next = blocks[i + 1];
    if (
      isTitleOnly(block) &&
      !looksLikeDescription(block.title) &&
      next &&
      isTitleOnly(next) &&
      looksLikeDescription(next.title)
    ) {
      items.push({ block: { ...block, body: [next.title] }, paired: true });
      i += 1;
    } else {
      items.push({ block });
    }
  }
  return items;
}

function appendProse(units: PortfolioUnit[], body: string[]) {
  const last = units.at(-1);
  if (last?.kind === "split" || last?.kind === "prose") {
    last.body.push(...body);
    return;
  }
  units.push({ kind: "prose", body: [...body] });
}

/**
 * Turns the blocks of a page into the units the page renders. The data mirrors the live site,
 * where a section is often split across several loose blocks (a title here, its text in the next
 * one). This groups them so no title is left alone and no text floats without its heading.
 */
export function composeBlocks(blocks: PortfolioBlock[]): PortfolioUnit[] {
  const items = pairTitles(blocks);
  const units: PortfolioUnit[] = [];

  for (let i = 0; i < items.length; i += 1) {
    const { block, paired } = items[i];

    switch (block.kind) {
      case "banner":
      case "intro":
        break;

      case "feature": {
        if (paired) {
          // Two or more title-and-description pairs in a row are the stages of a process.
          let end = i;
          while (items[end + 1]?.paired) end += 1;
          if (end > i) {
            units.push({
              kind: "steps",
              items: items.slice(i, end + 1).map(({ block: pair }) => ({
                title: pair.kind === "feature" ? (pair.title ?? "") : "",
                body: pair.kind === "feature" ? pair.body?.[0] : undefined,
              })),
            });
            i = end;
            break;
          }
        }

        if (isTitleOnly(block)) {
          const next = items[i + 1]?.block;
          if (next && takesHeading(next)) {
            items[i + 1] = { ...items[i + 1], block: { ...next, title: block.title } };
          } else if (
            next?.kind === "feature" &&
            next.title &&
            next.body?.length &&
            !next.eyebrow &&
            block.title.length <= SHORT_TITLE_MAX
          ) {
            items[i + 1] = { ...items[i + 1], block: { ...next, eyebrow: block.title } };
          } else {
            units.push({ kind: "highlight", title: block.title });
          }
          break;
        }

        if (!block.title) {
          if (block.body?.length) appendProse(units, block.body);
          break;
        }

        units.push({
          kind: "split",
          title: block.title,
          eyebrow: block.eyebrow,
          body: [...(block.body ?? [])],
          image: block.image,
          cta: block.cta,
          reverse: block.reverse,
          naturalRatio: block.naturalRatio,
        });
        break;
      }

      case "gallery": {
        // A lone photo is never left on its own: it becomes the media of the text beside it.
        const [only] = block.images;
        const previous = units.at(-1);
        const next = items[i + 1]?.block;
        if (
          block.images.length === 1 &&
          !block.title &&
          previous?.kind === "split" &&
          !previous.image
        ) {
          previous.image = only;
          break;
        }
        if (
          block.images.length === 1 &&
          !block.title &&
          next?.kind === "feature" &&
          next.title &&
          next.body?.length &&
          !next.image
        ) {
          items[i + 1] = { ...items[i + 1], block: { ...next, image: only } };
          break;
        }
        if (block.images.length === 1 && block.title) {
          units.push({
            kind: "split",
            title: block.title,
            body: block.body ? [block.body] : [],
            image: only,
          });
          break;
        }
        units.push({ kind: "block", block });
        break;
      }

      case "cards": {
        const [only] = block.items;
        if (block.items.length === 1 && only.body && !only.href) {
          units.push({ kind: "callout", heading: block.title, title: only.title, body: only.body });
          break;
        }
        units.push({ kind: "block", block });
        break;
      }

      case "steps":
        units.push({ kind: "steps", title: block.title, body: block.body, items: block.items });
        break;

      case "closing":
        units.push({ kind: "closing", title: block.title, body: block.body });
        break;

      default:
        units.push({ kind: "block", block });
    }
  }

  return units;
}
