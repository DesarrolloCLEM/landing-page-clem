import type { Metadata } from "next";

import { packageHref, type Portfolio } from "@/config/packages";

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
    // Without its own preview image the page inherits the site one from the root layout.
    ...(shareImage && {
      openGraph: {
        images: [{ url: shareImage.src, width: 1200, height: 675, alt: shareImage.alt }],
      },
    }),
  };
}
