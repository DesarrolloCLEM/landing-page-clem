import type { Metadata } from "next";

import { siteConfig } from "./site";

type OpenGraph = NonNullable<Metadata["openGraph"]>;
type OpenGraphImage = { url: string; alt: string; width?: number; height?: number };

/** Preview image used when a page has none of its own. */
export const defaultOgImage: OpenGraphImage = {
  url: "/images/og/clinica-la-esperanza.jpg",
  width: 1200,
  height: 630,
  alt: "Fachada de Clínica La Esperanza en Montería",
};

/**
 * Open Graph block of a page. A page that sets `openGraph` replaces the root one entirely, so
 * every page builds it with this helper to keep `site_name`, `locale`, `type` and `url`.
 */
export function pageOpenGraph(path: string | undefined, images?: OpenGraphImage[]): OpenGraph {
  return {
    type: "website",
    locale: "es_CO",
    siteName: siteConfig.titleSuffix,
    ...(path && { url: path }),
    images: images && images.length > 0 ? images : [defaultOgImage],
  };
}
