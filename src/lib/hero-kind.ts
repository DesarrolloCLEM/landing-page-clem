export type HeroKind = "photo" | "split" | "type";

/** Smallest widths (px) at which a photo works as a full-width hero or as a split one. */
const PHOTO_MIN_WIDTH = 1600;
const SPLIT_MIN_WIDTH = 1000;

/** Hero type for a photo of the given intrinsic width; `null` means there is no photo. */
export function heroKind(width: number | null): HeroKind {
  if (width === null) return "type";
  if (width >= PHOTO_MIN_WIDTH) return "photo";
  if (width >= SPLIT_MIN_WIDTH) return "split";
  return "type";
}
