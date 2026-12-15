import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { getPortfolio, getPublishedPortfolios } from "@/config/packages";
import { PortfolioPage, portfolioMetadata } from "@/features/packages";

// `dynamicParams` is not supported with cacheComponents: an unlisted slug is not prerendered
// and `notFound()` answers it with the 404 page (same pattern as the other dynamic routes).
export const ensureStatic = "navigation";
// Todo el contenido depende del parámetro: no hay un esqueleto común que precargar entre enlaces.
export const instant = false;

export function generateStaticParams() {
  return getPublishedPortfolios().map((portfolio) => ({ slug: portfolio.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/paquetes-integrales/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const portfolio = getPortfolio(slug);
  return portfolio ? portfolioMetadata(portfolio) : {};
}

export default async function Page({ params }: PageProps<"/paquetes-integrales/[slug]">) {
  const { slug } = await params;
  const portfolio = getPortfolio(slug);
  if (!portfolio) notFound();
  return <PortfolioPage portfolio={portfolio} />;
}
