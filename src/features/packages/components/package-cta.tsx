import { MessageCircle } from "lucide-react";

import { buttonVariants, ExternalLink } from "@/components/ui";
import { cn } from "@/lib/cn";

import { packagesCopy } from "../data/packages-copy";
import { whatsappHref } from "../lib/whatsapp-href";

export type PackageCtaProps = {
  portfolioName: string;
  /** Without a package name the link is the general portfolio inquiry. */
  packageName?: string;
  label?: string;
  className?: string;
};

/** WhatsApp link with a prefilled message that names the package and the portfolio. */
export function PackageCta({
  portfolioName,
  packageName,
  label = packagesCopy.cta.label,
  className,
}: PackageCtaProps) {
  return (
    <ExternalLink
      href={whatsappHref({ portfolioName, packageName })}
      className={cn(
        buttonVariants({ size: "lg" }),
        "bg-(--pkg-accent) text-(--pkg-ink) hover:bg-(--pkg-accent) hover:brightness-95",
        className,
      )}
    >
      <MessageCircle aria-hidden="true" />
      {label}
      {packageName && <span className="sr-only">: {packageName}</span>}
    </ExternalLink>
  );
}
