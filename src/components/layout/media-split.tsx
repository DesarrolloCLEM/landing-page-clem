import type { LucideIcon } from "lucide-react";
import Image, { type StaticImageData } from "next/image";
import type { ReactNode } from "react";

import { Eyebrow, Heading, type HeadingLevel, IconBox } from "@/components/ui";
import { cn } from "@/lib/cn";

export type MediaSplitProps = {
  title: ReactNode;
  titleAs?: HeadingLevel;
  eyebrow?: ReactNode;
  /** Body of the block: paragraphs, lists or links. */
  children?: ReactNode;
  /** Photo beside the text. Without it, `icon` fills the media side. */
  image?: { src: string | StaticImageData; alt: string };
  icon?: LucideIcon;
  /** `sizes` of the photo when the default (half of the container) does not fit. */
  sizes?: string;
  /**
   * Width in CSS px for a photo that is too small to fill half of the container: the media column
   * shrinks to it so the photo is never shown above half its resolution.
   */
  mediaWidth?: number;
  /** Natural proportion of the photo (width / height); without it the photo is cropped to 4:3. */
  mediaRatio?: number;
  /** Puts the media on the right from `lg`. */
  reverse?: boolean;
  className?: string;
};

/**
 * Image and text side by side. Without a photo it drops the media column and shows a large icon
 * beside the text, so sections never carry a low-resolution image nor an empty panel. Stack
 * several inside one `Section`.
 */
export function MediaSplit({
  title,
  titleAs = "h2",
  eyebrow,
  children,
  image,
  icon: Icon,
  reverse = false,
  sizes,
  mediaWidth,
  mediaRatio,
  className,
}: MediaSplitProps) {
  const text = (
    <div className="flex min-w-0 flex-col items-start gap-3">
      {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
      <Heading as={titleAs} size="lg">
        {title}
      </Heading>
      {children && (
        <div className="flex flex-col gap-3 text-base leading-relaxed text-muted">{children}</div>
      )}
    </div>
  );

  if (!image) {
    return (
      <div className={cn("flex flex-col gap-5 sm:flex-row sm:gap-8", className)}>
        {Icon && (
          <IconBox size="lg" className="sm:mt-1">
            <Icon />
          </IconBox>
        )}
        <div className="max-w-3xl">{text}</div>
      </div>
    );
  }

  return (
    <div
      className={cn(
        "grid items-center gap-6 lg:gap-12",
        mediaWidth
          ? "grid-cols-[minmax(0,1fr)] lg:grid-cols-[auto_minmax(0,1fr)]"
          : "lg:grid-cols-2",
        className,
      )}
    >
      <div
        style={{
          ...(mediaWidth ? { width: mediaWidth } : null),
          ...(mediaRatio ? { aspectRatio: mediaRatio } : null),
        }}
        className={cn(
          "relative max-w-full overflow-hidden rounded-card bg-surface shadow-card",
          !mediaRatio && "aspect-[4/3]",
          !mediaWidth && "w-full",
          reverse && "lg:order-last",
        )}
      >
        <Image
          src={image.src}
          alt={image.alt}
          fill
          sizes={
            mediaWidth
              ? `${mediaWidth}px`
              : (sizes ?? "(min-width: 1280px) 600px, (min-width: 1024px) 45vw, 100vw")
          }
          className="object-cover"
        />
      </div>
      {text}
    </div>
  );
}
