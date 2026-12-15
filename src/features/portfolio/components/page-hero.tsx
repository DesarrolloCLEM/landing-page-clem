import { PhotoHero, TypeHero } from "@/components/layout";
import { heroKind } from "@/lib/hero-kind";
import { iconFor } from "@/lib/icons";
import { getImageSize } from "@/lib/server/image-size";

import type { PortfolioHeroSource } from "../lib/compose-blocks";

// The live pages open with panoramic banners tinted in one color (about 4:1). Cropped to a hero
// they would be a blurry stripe, so anything wider than this ratio is dropped for the typographic hero.
const MAX_HERO_RATIO = 2.4;
// The portfolio heroes are 1440 px wide at most, so a 1500 px photo is already sharp (the main site
// asks for 1600 because its catalog also shows the photo on retina screens).
const PHOTO_HERO_MIN_WIDTH = 1500;

/** Hero of a portfolio page, chosen by the banner photo: full-width, split or typographic. */
export function PageHero({ hero }: { hero: PortfolioHeroSource }) {
  const size = hero.image ? getImageSize(hero.image.src) : null;
  const isPanoramic = size ? size.width / size.height > MAX_HERO_RATIO : false;
  const kind =
    hero.image && size && !isPanoramic
      ? size.width >= PHOTO_HERO_MIN_WIDTH
        ? "photo"
        : heroKind(size.width)
      : "type";

  if (hero.image && kind === "photo") {
    return (
      <PhotoHero
        title={hero.title}
        description={hero.description}
        image={hero.image}
        objectPosition={hero.focus}
        facts={hero.facts?.map((fact) => ({ ...fact, icon: iconFor(fact.label) }))}
      />
    );
  }

  return (
    <TypeHero
      title={hero.title}
      description={hero.description}
      chips={hero.chips}
      icon={iconFor(hero.title)}
      image={hero.image && kind === "split" ? hero.image : undefined}
    />
  );
}
