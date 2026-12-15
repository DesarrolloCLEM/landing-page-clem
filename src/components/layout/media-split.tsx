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
  /** Puts the media on the right from `lg`. */
  reverse?: boolean;
  className?: string;
};

/**
 * Image and text side by side. Without a photo it shows a large icon on a `brand-50` panel, so
 * sections never carry a low-resolution or generic image. Stack several inside one `Section`.
 */
export function MediaSplit({
  title,
  titleAs = "h2",
  eyebrow,
  children,
  image,
  icon: Icon,
  reverse = false,
  className,
}: MediaSplitProps) {
  const hasMedia = Boolean(image) || Boolean(Icon);
  return (
    <div
      className={cn("grid items-center gap-6 lg:gap-12", hasMedia && "lg:grid-cols-2", className)}
    >
      {image ? (
        <div
          className={cn(
            "relative aspect-[4/3] overflow-hidden rounded-card bg-surface shadow-card",
            reverse && "lg:order-last",
          )}
        >
          <Image
            src={image.src}
            alt={image.alt}
            fill
            sizes="(min-width: 1024px) 50vw, 100vw"
            className="object-cover"
          />
        </div>
      ) : (
        Icon && (
          <div
            className={cn(
              "flex aspect-[16/9] items-center justify-center rounded-card bg-brand-50 lg:aspect-[4/3]",
              reverse && "lg:order-last",
            )}
          >
            <IconBox size="xl" className="bg-white shadow-card">
              <Icon />
            </IconBox>
          </div>
        )
      )}
      <div className="flex flex-col items-start gap-3">
        {eyebrow && <Eyebrow>{eyebrow}</Eyebrow>}
        <Heading as={titleAs} size="lg">
          {title}
        </Heading>
        {children && (
          <div className="flex flex-col gap-3 text-base leading-relaxed text-muted">{children}</div>
        )}
      </div>
    </div>
  );
}
