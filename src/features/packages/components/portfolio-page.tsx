import { MessageCircle } from "lucide-react";
import Link from "next/link";

import { Container, Section } from "@/components/layout";
import { buttonVariants, ExternalLink, Heading, JsonLd, Text } from "@/components/ui";
import { getPublishedPortfolios, packageHref, type Portfolio } from "@/config/packages";
import { breadcrumbStructuredData, serviceStructuredData } from "@/config/structured-data";
import { cn } from "@/lib/cn";

import { packagesCopy } from "../data/packages-copy";
import { packagesAnchorId } from "../lib/anchors";
import { indexStyle } from "../lib/index-style";
import { whatsappHref } from "../lib/whatsapp-href";
import { BrochureLink } from "./brochure-link";
import { PackageSlide } from "./package-slide";
import { PortfolioHero } from "./portfolio-hero";

const OTHER_PORTFOLIOS_COUNT = 3;
const closingTitleId = "portfolio-closing-title";

/** The next portfolios by `order`, wrapping around at the end and skipping the current one. */
function nextPortfolios(current: Portfolio) {
  const all = getPublishedPortfolios();
  const start = all.findIndex((portfolio) => portfolio.slug === current.slug);
  const count = Math.min(OTHER_PORTFOLIOS_COUNT, all.length - 1);
  return Array.from({ length: count }, (_, step) => all[(start + step + 1) % all.length]);
}

export function PortfolioPage({ portfolio }: { portfolio: Portfolio }) {
  const { packages, name, theme } = portfolio;
  const others = nextPortfolios(portfolio);
  const path = packageHref(portfolio.slug);

  return (
    <div className={`pkg-theme-${theme}`}>
      <JsonLd
        data={breadcrumbStructuredData([
          { label: packagesCopy.index.breadcrumbHome, href: "/" },
          { label: packagesCopy.index.title, href: "/paquetes-integrales/" },
          { label: name },
        ])}
      />
      <JsonLd
        data={serviceStructuredData({
          name,
          description: portfolio.description,
          path,
          image: (portfolio.shareImage ?? portfolio.coverSlide)?.src,
          offers: packages.map((pkg) => ({
            name: pkg.name,
            description: pkg.description,
            price: pkg.price,
          })),
        })}
      />
      <PortfolioHero portfolio={portfolio} />

      {packages.length > 1 && (
        <nav
          aria-label={packagesCopy.hero.anchorsLabel}
          className="sticky top-16 z-20 border-b border-border bg-white/95 backdrop-blur sm:top-20"
        >
          <Container className="flex items-center gap-3 overflow-x-auto py-3">
            <span className="shrink-0 font-heading text-sm font-bold text-ink-muted">
              {packagesCopy.hero.anchorsTitle}
            </span>
            <ul className="flex gap-2">
              {packages.map((pkg) => (
                <li key={pkg.id}>
                  <a
                    href={`#${pkg.id}`}
                    className="inline-flex min-h-11 items-center rounded-full bg-(--pkg-soft) px-4 font-heading text-sm font-bold whitespace-nowrap text-navy transition-colors hover:bg-(--pkg-accent) hover:text-(--pkg-ink)"
                  >
                    {pkg.name}
                  </a>
                </li>
              ))}
            </ul>
          </Container>
        </nav>
      )}

      <Section id={packagesAnchorId} aria-label={packagesCopy.hero.sectionLabel}>
        <Container className="flex flex-col gap-8 lg:gap-12">
          {packages.map((pkg, index) => (
            <PackageSlide
              key={pkg.id}
              pkg={pkg}
              portfolioName={name}
              index={index}
              includedPackage={packages.find((candidate) => candidate.id === pkg.includes)}
            />
          ))}
        </Container>
      </Section>

      <Section tone="navy" aria-labelledby={closingTitleId}>
        <Container className="flex flex-col gap-12">
          <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
            <div className="flex max-w-2xl flex-col gap-3">
              <Heading as="h2" id={closingTitleId} size="xl">
                {packagesCopy.closing.title}
              </Heading>
              <Text size="lead" tone="muted">
                {packagesCopy.closing.description}
              </Text>
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <ExternalLink
                href={whatsappHref({ portfolioName: name })}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-(--pkg-accent) text-(--pkg-ink) hover:bg-(--pkg-accent) hover:brightness-95",
                )}
              >
                <MessageCircle aria-hidden="true" />
                {packagesCopy.closing.whatsapp}
              </ExternalLink>
              <BrochureLink portfolio={portfolio} variant="inverse" size="lg" />
            </div>
          </div>

          <Text size="small" tone="muted">
            {packagesCopy.closing.priceNote}
          </Text>

          {others.length > 0 && (
            <div className="flex flex-col gap-5">
              <Heading as="h3" size="md">
                {packagesCopy.closing.othersTitle}
              </Heading>
              <ul className="grid gap-4 md:grid-cols-3">
                {others.map((other, index) => (
                  <li
                    key={other.slug}
                    className={`pkg-theme-${other.theme}`}
                    style={indexStyle(index)}
                  >
                    <Link
                      href={packageHref(other.slug)}
                      className="flex h-full flex-col gap-1 rounded-2xl border-l-8 border-(--pkg-accent) bg-white p-5 text-ink transition-transform hover:-translate-y-1 focus-visible:outline-white"
                    >
                      <span className="font-heading text-lg font-extrabold text-navy">
                        {other.name}
                      </span>
                      <span className="text-sm text-ink-muted">{other.tagline}</span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </Container>
      </Section>
    </div>
  );
}
