import { loadPublishedPortfolios } from "./load-portfolios";

export type { HealthPackage, Portfolio, PortfolioIcon, PortfolioTheme } from "./schema";

export function getPublishedPortfolios() {
  return loadPublishedPortfolios();
}

export function getPortfolio(slug: string) {
  return loadPublishedPortfolios().find((portfolio) => portfolio.slug === slug);
}

export function packageHref(slug: string) {
  return `/paquetes-integrales/${slug}/`;
}
