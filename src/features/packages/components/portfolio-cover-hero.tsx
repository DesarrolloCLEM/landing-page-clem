import Image from "next/image";
import { ViewTransition } from "react";

import { Container } from "@/components/layout";
import { Breadcrumbs, buttonVariants, Text } from "@/components/ui";
import { packageHref, type Portfolio } from "@/config/packages";
import { cn } from "@/lib/cn";
import { transitionName } from "@/lib/transition-name";

import { packagesCopy } from "../data/packages-copy";
import { packagesAnchorId } from "../lib/anchors";
import { formatPrice } from "../lib/format-price";
import { lowestPrice } from "../lib/lowest-price";
import { BrochureLink } from "./brochure-link";
import { portfolioTitleId, PortfolioTitle } from "./portfolio-title";

/**
 * Hero that shows the first slide of the Canva brochure whole (16:9, never cropped) as the main
 * piece, with the visible `<h1>`, tagline and calls to action right below it.
 */
export function PortfolioCoverHero({ portfolio }: { portfolio: Portfolio }) {
  const { name, tagline, description, packages, slug } = portfolio;
  const coverSlide = portfolio.coverSlide;
  if (!coverSlide) return null;
  const from = lowestPrice(packages);

  return (
    <section
      aria-labelledby={portfolioTitleId}
      className="relative isolate overflow-hidden bg-(--pkg-soft)"
    >
      <Container className="flex flex-col gap-8 py-8 lg:gap-10 lg:py-12">
        <Breadcrumbs
          items={[
            { label: packagesCopy.index.breadcrumbHome, href: "/" },
            { label: packagesCopy.index.title, href: "/paquetes-integrales/" },
            { label: name },
          ]}
        />

        {/* The width follows the screen height so the h1 peeks above the fold on short laptops. */}
        <ViewTransition name={transitionName(packageHref(slug))} share="auto" default="none">
          <div className="pkg-visual relative mx-auto aspect-video w-full max-w-[max(40rem,calc((100svh-16rem)*16/9))] overflow-hidden rounded-3xl bg-(--pkg-accent) shadow-card lg:rounded-[2.5rem]">
            <Image
              src={coverSlide.src}
              alt={coverSlide.alt}
              fill
              preload
              quality={90}
              sizes="(min-width: 1280px) 1216px, 100vw"
              className="object-contain"
            />
          </div>
        </ViewTransition>

        <div className="grid items-end gap-6 lg:grid-cols-[1.3fr_1fr] lg:gap-12">
          <div className="flex flex-col gap-4">
            <PortfolioTitle name={name} className="text-4xl sm:text-5xl lg:text-6xl" />
            <p className="pkg-tagline w-fit max-w-full rounded-xl bg-(--pkg-accent) px-4 py-2 font-heading text-lg font-bold text-(--pkg-ink) sm:text-xl">
              {tagline}
            </p>
            <Text size="lead" className="max-w-2xl text-ink-muted">
              {description}
            </Text>
          </div>

          <div className="flex flex-col gap-4 lg:items-end">
            <p className="w-fit rounded-2xl bg-white px-4 py-2 text-sm text-ink shadow-card">
              <span className="font-bold text-navy">
                {packages.length}{" "}
                {packages.length === 1
                  ? packagesCopy.card.packageOne
                  : packagesCopy.card.packageMany}
              </span>
              {from !== null && (
                <>
                  {" · "}
                  {packagesCopy.hero.priceFrom}{" "}
                  <span className="font-bold">{formatPrice(from)}</span>
                </>
              )}
            </p>
            <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap lg:justify-end">
              <a
                href={`#${packagesAnchorId}`}
                className={cn(
                  buttonVariants({ size: "lg" }),
                  "bg-(--pkg-accent) text-(--pkg-ink) hover:bg-(--pkg-accent) hover:brightness-95",
                )}
              >
                {packagesCopy.hero.seePackages}
              </a>
              <BrochureLink portfolio={portfolio} size="lg" />
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
