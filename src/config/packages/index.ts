import { loadPublishedPortfolios } from "./load-portfolios";

export { packageHref } from "./href";

export type { HealthPackage, Portfolio, PortfolioIcon, PortfolioTheme } from "./schema";

export function getPublishedPortfolios() {
  return loadPublishedPortfolios();
}

export function getPortfolio(slug: string) {
  return loadPublishedPortfolios().find((portfolio) => portfolio.slug === slug);
}
