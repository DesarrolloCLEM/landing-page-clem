import Image from "next/image";
import { ViewTransition } from "react";

import { Container } from "@/components/layout";
import { Breadcrumbs, buttonVariants, Heading, Text } from "@/components/ui";
import { packageHref, type Portfolio } from "@/config/packages";
import { cn } from "@/lib/cn";
import { transitionName } from "@/lib/transition-name";

import { packagesCopy } from "../data/packages-copy";
import { formatPrice } from "../lib/format-price";
import { indexStyle } from "../lib/index-style";
import { lowestPrice } from "../lib/lowest-price";
import { portfolioIcons } from "../lib/portfolio-icons";
import { BrochureLink } from "./brochure-link";
import { ThemeDecor } from "./theme-decor";

export const portfolioTitleId = "portfolio-title";
export const packagesAnchorId = "paquetes";

/** Cover-like opening: big title, tagline band, highlights and a photo or a themed composition. */
export function PortfolioHero({ portfolio }: { portfolio: Portfolio }) {
  const { name, tagline, description, highlights, heroImage, packages } = portfolio;
  const words = name.split(" ");
  const from = lowestPrice(packages);
  const CoverIcon = portfolioIcons[highlights?.[0]?.icon ?? "heart-pulse"];

  return (
    <section
      aria-labelledby={portfolioTitleId}
      className="relative isolate overflow-hidden bg-(--pkg-soft)"
    >
      <Container className="grid min-h-[min(100svh,56rem)] items-center gap-10 py-10 lg:grid-cols-[1.1fr_1fr] lg:gap-14 lg:py-16">
        <div className="flex flex-col gap-6">
          <Breadcrumbs
            items={[
              { label: packagesCopy.index.breadcrumbHome, href: "/" },
              { label: packagesCopy.index.title, href: "/paquetes-integrales/" },
              { label: name },
            ]}
          />

          <Heading
            as="h1"
            size="display"
            id={portfolioTitleId}
            className="text-5xl leading-[1.05] sm:text-6xl lg:text-7xl"
          >
            {words.map((word, index) => {
              const isAccent = index === words.length - 1;
              return (
                <span key={`${word}-${index}`}>
                  {index > 0 && " "}
                  <span className="inline-block overflow-clip pb-1 align-bottom">
                    <span className="pkg-word inline-block" style={indexStyle(index)}>
                      <span
                        className={cn(
                          isAccent &&
                            "rounded-2xl bg-(--pkg-accent) [box-decoration-break:clone] px-3 text-(--pkg-ink)",
                        )}
                      >
                        {word}
                      </span>
                    </span>
                  </span>
                </span>
              );
            })}
          </Heading>

          <p className="pkg-tagline w-fit max-w-full rounded-xl bg-(--pkg-accent) px-4 py-2 font-heading text-lg font-bold text-(--pkg-ink) sm:text-xl">
            {tagline}
          </p>

          <Text size="lead" className="max-w-xl text-ink-muted">
            {description}
          </Text>

          {highlights && (
            <ul className="flex flex-wrap gap-x-6 gap-y-4">
              {highlights.map((highlight, index) => {
                const Icon = portfolioIcons[highlight.icon];
                return (
                  <li
                    key={highlight.label}
                    className="pkg-pop flex items-center gap-3"
                    style={indexStyle(index)}
                  >
                    <span
                      aria-hidden="true"
                      className="inline-flex size-12 shrink-0 items-center justify-center rounded-full bg-(--pkg-accent) text-(--pkg-ink) [&_svg]:size-6"
                    >
                      <Icon />
                    </span>
                    <span className="font-heading text-sm font-bold text-navy">
                      {highlight.label}
                    </span>
                  </li>
                );
              })}
            </ul>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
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

        <ViewTransition
          name={transitionName(packageHref(portfolio.slug))}
          share="auto"
          default="none"
        >
          <div
            className={cn(
              "pkg-visual relative aspect-[4/3] w-full overflow-hidden bg-(--pkg-accent) lg:aspect-square",
              "rounded-tl-[4rem] rounded-tr-3xl rounded-br-[4rem] rounded-bl-3xl shadow-card",
            )}
          >
            {heroImage ? (
              <Image
                src={heroImage.src}
                alt={heroImage.alt}
                fill
                preload
                sizes="(min-width: 1024px) 45vw, 100vw"
                className="pkg-kenburns object-cover"
              />
            ) : (
              <>
                <ThemeDecor theme={portfolio.theme} className="pkg-kenburns" />
                <span
                  aria-hidden="true"
                  className="absolute top-1/2 left-1/2 inline-flex size-32 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-white text-navy shadow-card sm:size-40 [&_svg]:size-14 sm:[&_svg]:size-16"
                >
                  <CoverIcon />
                </span>
              </>
            )}
            <p className="absolute bottom-4 left-4 rounded-2xl bg-white px-4 py-2 text-sm text-ink shadow-card">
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
          </div>
        </ViewTransition>
      </Container>
    </section>
  );
}
