import { cva, type VariantProps } from "class-variance-authority";
import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Heading, type HeadingLevel } from "./heading";
import { IconBox } from "./icon-box";

export const highlightBlockVariants = cva(
  "grid items-center gap-6 rounded-card p-6 sm:p-8 lg:gap-10 lg:p-10",
  {
    variants: {
      tone: {
        brand: "bg-brand-50",
        emergency: "bg-emergency-50",
      },
      hasContent: {
        true: "lg:grid-cols-[minmax(0,1fr)_minmax(0,1.4fr)]",
        false: "",
      },
    },
    defaultVariants: { tone: "brand", hasContent: false },
  },
);

export type HighlightBlockProps = Pick<VariantProps<typeof highlightBlockVariants>, "tone"> & {
  title: ReactNode;
  titleAs?: HeadingLevel;
  description?: ReactNode;
  /** Large icon above the title. */
  icon?: LucideIcon;
  /** Large figure above the title, used instead of the icon. */
  figure?: string;
  /** Content shown beside the title, such as a `SignalList`. */
  children?: ReactNode;
  className?: string;
};

/** Block on a soft background that stands out in a page: a title with an icon or a figure. */
export function HighlightBlock({
  title,
  titleAs = "h2",
  description,
  icon: Icon,
  figure,
  tone = "brand",
  children,
  className,
}: HighlightBlockProps) {
  // A title with nothing else is a slim banner: the icon sits beside it instead of above.
  const isTitleOnly = !description && !children;
  return (
    <div
      className={cn(
        highlightBlockVariants({ tone, hasContent: Boolean(children) }),
        isTitleOnly && "py-5 sm:py-5 lg:py-6",
        className,
      )}
    >
      <div
        className={cn(
          "flex items-start gap-4",
          isTitleOnly ? "flex-row items-center sm:gap-6" : "flex-col",
        )}
      >
        {Icon && (
          <IconBox size="lg" tone={tone === "emergency" ? "emergency" : "primary"}>
            <Icon />
          </IconBox>
        )}
        {!Icon && figure && (
          <p className="font-heading text-5xl leading-none font-extrabold text-primary sm:text-6xl">
            {figure}
          </p>
        )}
        <Heading as={titleAs} size="lg">
          {title}
        </Heading>
        {description && (
          <p className="max-w-xl text-base leading-relaxed text-muted">{description}</p>
        )}
      </div>
      {children && <div>{children}</div>}
    </div>
  );
}
