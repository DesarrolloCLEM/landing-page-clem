import { ArrowRight } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { ViewTransition } from "react";

import { packageHref, type Portfolio } from "@/config/packages";
import { transitionName } from "@/lib/transition-name";

import { packagesCopy } from "../data/packages-copy";
import { formatPrice } from "../lib/format-price";
import { lowestPrice } from "../lib/lowest-price";
import { BrochureLink } from "./brochure-link";
import { ThemeDecor } from "./theme-decor";

/**
 * Index card. The main link is stretched over the whole card with a pseudo-element, so the
 * brochure link sits next to it (above, with `z-10`) instead of inside it.
 */
export function PortfolioCard({ portfolio }: { portfolio: Portfolio }) {
  const { name, tagline, coverSlide, heroImage, packages, theme } = portfolio;
  // The Canva slide is 16:9 like the card, so it fits whole; it is also the hero it morphs into.
  const cover = coverSlide ?? heroImage;
  const from = lowestPrice(packages);
  const count = packages.length;

  return (
    <article
      className={`pkg-theme-${theme} group relative flex h-full flex-col overflow-hidden rounded-3xl border border-border bg-white text-ink shadow-card transition-shadow focus-within:shadow-card-hover hover:shadow-card-hover`}
    >
      <ViewTransition
        name={transitionName(packageHref(portfolio.slug))}
        share="auto"
        default="none"
      >
        <div className="relative aspect-[16/9] overflow-hidden bg-(--pkg-accent)">
          {cover ? (
            <Image
              src={cover.src}
              alt=""
              fill
              sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
              className="object-cover transition-transform duration-500 group-hover:scale-105"
            />
          ) : (
            <ThemeDecor
              theme={theme}
              className="transition-transform duration-500 group-hover:scale-110"
            />
          )}
        </div>
      </ViewTransition>

      <div className="flex flex-1 flex-col gap-3 p-6">
        <h2 className="font-heading text-2xl font-extrabold text-navy">
          <Link
            href={packageHref(portfolio.slug)}
            className="rounded-sm after:absolute after:inset-0 after:content-[''] focus-visible:after:outline-2 focus-visible:after:outline-offset-2 focus-visible:after:outline-primary"
          >
            {name}
          </Link>
        </h2>
        <p className="text-ink-muted">{tagline}</p>
        <p className="mt-auto flex flex-wrap items-center gap-2 pt-2 text-sm">
          <span className="rounded-full bg-(--pkg-accent) px-3 py-1 font-heading font-bold text-(--pkg-ink)">
            {count} {count === 1 ? packagesCopy.card.packageOne : packagesCopy.card.packageMany}
          </span>
          {from !== null && (
            <span>
              {packagesCopy.card.from} <strong className="text-navy">{formatPrice(from)}</strong>
            </span>
          )}
        </p>
        <span
          aria-hidden="true"
          className="inline-flex items-center gap-1 font-heading font-bold text-emphasis"
        >
          {packagesCopy.card.action}
          <ArrowRight className="size-4 transition-transform group-hover:translate-x-1" />
        </span>
        {portfolio.brochure && (
          <BrochureLink
            portfolio={portfolio}
            variant="ghost"
            size="sm"
            className="relative z-10 self-start"
          />
        )}
      </div>
    </article>
  );
}
