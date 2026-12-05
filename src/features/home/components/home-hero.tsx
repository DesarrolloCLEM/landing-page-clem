import { CalendarCheck, FileSearch, Smartphone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container } from "@/components/layout";
import { buttonVariants, ExternalLink } from "@/components/ui";
import { siteConfig } from "@/config/site";
import { cn } from "@/lib/cn";

import { hero } from "../data/home";

const outlineInverse =
  "bg-transparent text-white ring-2 ring-white/70 ring-inset hover:bg-white/10";

export function HomeHero() {
  return (
    <section aria-labelledby="page-title" className="relative isolate overflow-hidden bg-ink">
      {/* Starts 80px above the hero so the parallax never leaves a gap at the top. */}
      <div className="motion-parallax absolute inset-x-0 -top-20 bottom-0 -z-20">
        <Image
          src={hero.image.src}
          alt={hero.image.alt}
          fill
          preload
          // The hero is taller than 16:9, so object-cover paints the photo wider than the
          // viewport: below 1166px (656px tall × 1672/941) it needs at least 1166px of width.
          sizes="(max-width: 1165px) 1166px, 100vw"
          // High quality for the main photo; 90 must stay in images.qualities (next.config.ts).
          quality={90}
          className="object-cover object-[60%_center]"
        />
      </div>
      {/* ink/75 is the minimum behind the text: the tagline (sky-accent) keeps 4.5:1 even over
          white parts of the photo. On large screens it holds up to 65% of the width, where the
          text and buttons end, and fades to the right to show the facade. */}
      <div
        aria-hidden="true"
        className="absolute inset-0 -z-10 bg-ink/75 lg:bg-transparent lg:bg-linear-to-r lg:from-ink/85 lg:via-ink/75 lg:via-65% lg:to-ink/10"
      />
      <Container className="motion-fade-out flex min-h-[32rem] flex-col justify-center gap-6 py-16 sm:min-h-[36rem] lg:py-24">
        <p className="font-heading text-sm font-bold tracking-widest text-sky-accent uppercase">
          {siteConfig.tagline}
        </p>
        <h1
          id="page-title"
          className="max-w-2xl font-heading text-4xl leading-tight font-extrabold tracking-tight text-balance text-white sm:text-5xl lg:text-6xl"
        >
          {hero.title}
        </h1>
        <p className="max-w-xl text-lg leading-relaxed text-brand-100 sm:text-xl">
          {hero.subtitle}
        </p>
        <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:flex-wrap">
          <Link
            href={hero.actions.appointment.href}
            className={buttonVariants({ variant: "inverse", size: "lg" })}
          >
            <CalendarCheck aria-hidden="true" />
            {hero.actions.appointment.label}
          </Link>
          <Link
            href={hero.actions.app.href}
            className={cn(buttonVariants({ size: "lg" }), outlineInverse)}
          >
            <Smartphone aria-hidden="true" />
            {hero.actions.app.label}
          </Link>
          <ExternalLink
            href={hero.actions.results.href}
            className={cn(buttonVariants({ size: "lg" }), outlineInverse)}
          >
            <FileSearch aria-hidden="true" />
            {hero.actions.results.label}
          </ExternalLink>
        </div>
      </Container>
    </section>
  );
}
