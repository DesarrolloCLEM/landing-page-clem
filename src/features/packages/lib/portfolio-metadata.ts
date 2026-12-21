import type { Metadata } from "next";

import { packageHref, type Portfolio } from "@/config/packages";
import { pageOpenGraph } from "@/config/seo";

const MAX_DESCRIPTION = 160;

export function portfolioMetadata(portfolio: Portfolio): Metadata {
  const { description, shareImage, name, slug } = portfolio;
  const summary =
    description.length > MAX_DESCRIPTION
      ? `${description.slice(0, MAX_DESCRIPTION - 1).trimEnd()}…`
      : description;
  return {
    title: `${name}: paquetes integrales`,
    description: summary,
    alternates: { canonical: packageHref(slug) },
    openGraph: pageOpenGraph(
      packageHref(slug),
      shareImage
        ? [{ url: shareImage.src, width: 1200, height: 675, alt: shareImage.alt }]
        : undefined,
    ),
  };
}
