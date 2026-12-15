import { Check } from "lucide-react";

import { CountUp, Heading, Text } from "@/components/ui";
import type { HealthPackage } from "@/config/packages";

import { packagesCopy } from "../data/packages-copy";
import { formatPrice } from "../lib/format-price";
import { indexStyle } from "../lib/index-style";
import { PackageCta } from "./package-cta";

export type PackageSlideProps = {
  pkg: HealthPackage;
  portfolioName: string;
  /** Position of the slide in the portfolio, from 0. */
  index: number;
  /** Package this one builds on ("Incluye todo lo de X, más:"). */
  includedPackage?: HealthPackage;
};

/** One "slide" per package: name, audience, price, description, CTA and the included items. */
export function PackageSlide({ pkg, portfolioName, index, includedPackage }: PackageSlideProps) {
  const titleId = `${pkg.id}-title`;
  const number = String(index + 1).padStart(2, "0");
  // A one-package portfolio repeats the hero's name: give the landmark a distinct label.
  const repeatsPortfolioName = pkg.name === portfolioName;

  return (
    <section
      id={pkg.id}
      aria-labelledby={repeatsPortfolioName ? undefined : titleId}
      aria-label={repeatsPortfolioName ? `Detalle del paquete ${pkg.name}` : undefined}
      className="pkg-slide scroll-mt-16"
      style={indexStyle(index)}
    >
      <div className="relative overflow-clip rounded-[2rem] bg-(--pkg-soft) p-6 sm:p-10 lg:rounded-[2.5rem] lg:p-14">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute top-2 right-6 font-heading text-[6rem] leading-none font-extrabold text-(--pkg-accent)/25 select-none sm:text-[12rem]"
        >
          {number}
        </span>

        <div className="relative grid gap-8 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="flex flex-col items-start gap-5">
            {pkg.audience && (
              <p className="rounded-full bg-(--pkg-accent) px-4 py-1 font-heading text-sm font-bold text-(--pkg-ink)">
                {pkg.audience}
              </p>
            )}
            <Heading as="h2" size="xl" id={titleId} className="sm:text-5xl">
              {pkg.name}
            </Heading>
            <p className="font-heading text-4xl font-extrabold text-navy sm:text-5xl">
              <span className="sr-only">{packagesCopy.slide.priceLabel}: </span>
              {pkg.price === null ? (
                <span className="text-3xl sm:text-4xl">{formatPrice(pkg.price)}</span>
              ) : (
                <CountUp value={formatPrice(pkg.price)} />
              )}
            </p>
            {pkg.description && (
              <Text size="lead" className="max-w-md text-ink-muted">
                {pkg.description}
              </Text>
            )}
            <PackageCta portfolioName={portfolioName} packageName={pkg.name} />
          </div>

          <div className="flex flex-col gap-4 rounded-3xl bg-white p-6 text-ink shadow-card sm:p-8">
            <p className="font-heading font-bold text-navy">
              {includedPackage ? (
                <>
                  {packagesCopy.slide.includesPrefix}{" "}
                  <a
                    href={`#${includedPackage.id}`}
                    className="underline decoration-(--pkg-accent) decoration-4 underline-offset-4"
                  >
                    {includedPackage.name}
                  </a>
                  {packagesCopy.slide.includesSuffix}
                </>
              ) : (
                packagesCopy.slide.itemsLabel
              )}
            </p>
            <ul className="flex flex-col gap-3">
              {pkg.items.map((item, itemIndex) => (
                <li key={item.title} className="pkg-item flex gap-3" style={indexStyle(itemIndex)}>
                  <span
                    aria-hidden="true"
                    className="mt-0.5 inline-flex size-6 shrink-0 items-center justify-center rounded-full bg-(--pkg-accent) text-(--pkg-ink) [&_svg]:size-4"
                  >
                    <Check />
                  </span>
                  <span className="flex flex-col">
                    <span className="font-semibold">{item.title}</span>
                    {item.detail && <span className="text-sm text-ink-muted">{item.detail}</span>}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
