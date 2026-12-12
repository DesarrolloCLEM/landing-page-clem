import { Download } from "lucide-react";

import { buttonVariants, type ButtonProps } from "@/components/ui";
import type { Portfolio } from "@/config/packages";
import { cn } from "@/lib/cn";
import { formatFileSize } from "@/lib/format-file-size";

import { packagesCopy } from "../data/packages-copy";

export type BrochureLinkProps = {
  portfolio: Pick<Portfolio, "slug" | "name" | "brochure">;
  variant?: ButtonProps["variant"];
  size?: ButtonProps["size"];
  className?: string;
};

/**
 * Button that downloads the portfolio PDF. It does not reuse `DocumentLink` because that one is a
 * row-shaped card with its own title; here a button is needed next to the main call to action.
 * Without a brochure it renders nothing.
 */
export function BrochureLink({
  portfolio,
  variant = "secondary",
  size,
  className,
}: BrochureLinkProps) {
  const { brochure } = portfolio;
  if (!brochure) return null;
  const fileSize = formatFileSize(brochure.sizeBytes);

  return (
    <a
      href={brochure.src}
      download={`clinica-la-esperanza-${portfolio.slug}.pdf`}
      className={cn(buttonVariants({ variant, size }), className)}
    >
      <Download aria-hidden="true" />
      {packagesCopy.brochure.label}
      {/* The name adds the portfolio and the size: "Descargar portafolio (PDF), Latidos de Vida, 2,4 MB". */}
      <span className="sr-only">
        , {portfolio.name}, {fileSize}
      </span>
      <span aria-hidden="true" className="text-xs font-semibold opacity-80">
        {fileSize}
      </span>
    </a>
  );
}
