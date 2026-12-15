import Image, { type StaticImageData } from "next/image";

import { cn } from "@/lib/cn";

export type MosaicImage = { src: string | StaticImageData; alt: string };

export type MosaicGalleryProps = {
  images: MosaicImage[];
  className?: string;
};

type Layout = {
  grid: string;
  cell: (index: number) => string;
  sizes: (index: number) => string;
};

const half = "(min-width: 1024px) 50vw, 100vw";
const third = "(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw";
const featured = "(min-width: 1024px) 66vw, 100vw";
// Cells of a fixed-height mosaic are not aspect-ratio boxes on large screens.
const fixedRows = "aspect-[4/3] lg:aspect-auto";

function layoutFor(count: number): Layout {
  switch (count) {
    case 1:
      return {
        grid: "mx-auto w-full max-w-3xl",
        cell: () => "aspect-[3/2]",
        sizes: () => "(min-width: 768px) 768px, 100vw",
      };
    case 2:
      return { grid: "sm:grid-cols-2", cell: () => "aspect-[4/3]", sizes: () => half };
    case 3:
      return {
        grid: "sm:grid-cols-2 lg:h-[30rem] lg:grid-cols-3 lg:grid-rows-2",
        cell: (i) => cn(fixedRows, i === 0 && "sm:col-span-2 lg:col-span-2 lg:row-span-2"),
        sizes: (i) => (i === 0 ? featured : third),
      };
    case 4:
      return { grid: "sm:grid-cols-2", cell: () => "aspect-[4/3]", sizes: () => half };
    case 5:
      return {
        grid: "sm:grid-cols-2 lg:h-[32rem] lg:grid-cols-4 lg:grid-rows-2",
        cell: (i) => cn(fixedRows, i === 0 && "sm:col-span-2 lg:col-span-2 lg:row-span-2"),
        sizes: (i) => (i === 0 ? half : "(min-width: 1024px) 25vw, 50vw"),
      };
    default:
      return {
        grid: "sm:grid-cols-2 lg:grid-cols-3",
        cell: () => "aspect-[4/3]",
        sizes: () => third,
      };
  }
}

/** Photo mosaic whose template depends on how many photos there are (1 to 6 or more). */
export function MosaicGallery({ images, className }: MosaicGalleryProps) {
  if (images.length === 0) return null;
  const layout = layoutFor(images.length);
  return (
    <ul className={cn("grid gap-3 sm:gap-4", layout.grid, className)}>
      {images.map((image, index) => (
        <li
          key={typeof image.src === "string" ? image.src : image.src.src}
          className={cn(
            "relative overflow-hidden rounded-card bg-surface shadow-card",
            layout.cell(index),
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes={layout.sizes(index)}
            className="object-cover"
          />
        </li>
      ))}
    </ul>
  );
}
