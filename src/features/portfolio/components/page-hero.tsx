import { PageHeader, PhotoHero, TypeHero } from "@/components/layout";
import { heroKind } from "@/lib/hero-kind";
import { iconFor } from "@/lib/icons";
import { getImageSize } from "@/lib/server/image-size";

import type { PortfolioHeroSource } from "../lib/compose-blocks";

// The live pages open with panoramic banners tinted in one color (about 4:1). Cropped to a hero
// they would be a blurry stripe, so anything wider than this ratio is dropped for the typographic hero.
const MAX_HERO_RATIO = 2.4;

/** Hero of a portfolio page, chosen by the banner photo: full-width, split or typographic. */
export function PageHero({ hero }: { hero: PortfolioHeroSource }) {
  const size = hero.image ? getImageSize(hero.image.src) : null;
  const isPanoramic = size ? size.width / size.height > MAX_HERO_RATIO : false;
  const kind = hero.image && size && !isPanoramic ? heroKind(size.width) : "type";

  if (hero.image && kind === "photo") {
    return (
      <PhotoHero
        title={hero.title}
        description={hero.description}
        image={hero.image}
        facts={hero.facts?.map((fact) => ({ ...fact, icon: iconFor(fact.label) }))}
      />
    );
  }

  if (hero.image && kind === "split") {
    return <PageHeader title={hero.title} description={hero.description} image={hero.image} />;
  }

  return <TypeHero title={hero.title} description={hero.description} icon={iconFor(hero.title)} />;
}
