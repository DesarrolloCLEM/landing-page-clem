import { ArrowRight, BedDouble, Building2, ShieldCheck, TrendingUp } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container, Grid, Section } from "@/components/layout";
import { Eyebrow, Heading, IconBox, StatCard, Tabs, Text, type TabItem } from "@/components/ui";

import {
  capacityStats,
  growthStats,
  presentationTab,
  whoWeAre,
  whoWeAreTiles,
  whyChooseUs,
} from "../data/portfolio-home";

const tileIcons = {
  shield: ShieldCheck,
  trending: TrendingUp,
  bed: BedDouble,
} as const;

// The last three figures of the installed capacity, shown beside the presentation text.
const presentationStats = capacityStats.slice(-3);

function PresentationPanel() {
  return (
    <div className="grid overflow-hidden rounded-[2rem] border border-border bg-white shadow-card lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]">
      <div className="relative aspect-[3/2] lg:aspect-auto lg:min-h-96">
        <Image
          src={presentationTab.image.src}
          alt={presentationTab.image.alt}
          fill
          sizes="(min-width: 1280px) 640px, (min-width: 1024px) 50vw, 100vw"
          className="object-cover"
        />
      </div>
      <div className="flex flex-col justify-center gap-8 p-6 sm:p-10 lg:p-12">
        <p className="border-l-4 border-primary pl-5 font-heading text-xl leading-snug font-bold text-navy sm:text-2xl">
          {presentationTab.description}
        </p>
        <dl className="grid grid-cols-3 gap-4 border-t border-border pt-6">
          {presentationStats.map((stat) => (
            <div key={stat.label} className="flex flex-col-reverse justify-end gap-1">
              <dt className="text-[0.9375rem] leading-snug text-ink-muted">{stat.label}</dt>
              <dd className="font-heading text-3xl leading-none font-extrabold text-primary sm:text-4xl">
                {stat.value}
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </div>
  );
}

function WhyChooseUsPanel() {
  return (
    <Grid as="ul" cols={2} gap="md">
      {whyChooseUs.map((item) => (
        <li key={item.title}>
          <Link
            href={item.href}
            className="group flex h-full items-start gap-4 rounded-card border border-border bg-white p-5 shadow-card transition-shadow hover:shadow-card-hover"
          >
            <IconBox>
              <ArrowRight />
            </IconBox>
            <span className="flex flex-col gap-1">
              <span className="font-heading text-lg font-bold text-navy">{item.title}</span>
              <span className="text-sm leading-relaxed text-ink-muted">{item.description}</span>
            </span>
          </Link>
        </li>
      ))}
    </Grid>
  );
}

function CapacityPanel() {
  return (
    <dl className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {capacityStats.map((stat) => (
        <StatCard key={stat.label} value={stat.value} label={stat.label} variant="card" />
      ))}
    </dl>
  );
}

function GrowthPanel() {
  return (
    <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
      {growthStats.map((stat) => (
        <li
          key={stat.caption}
          className="flex flex-col items-center gap-1 rounded-card border border-border bg-white p-6 text-center shadow-card"
        >
          <p className="font-heading text-sm font-bold tracking-wide text-primary uppercase">
            {stat.caption}
          </p>
          <p className="font-heading text-4xl font-extrabold text-navy">{stat.value}</p>
          {stat.label ? <p className="text-sm text-ink-muted">{stat.label}</p> : null}
        </li>
      ))}
    </ul>
  );
}

const tabs: TabItem[] = [
  {
    id: "presentacion",
    label: "Presentación",
    icon: <Building2 />,
    content: <PresentationPanel />,
  },
  {
    id: "por-que-elegirnos",
    label: "Por qué elegirnos",
    icon: <ShieldCheck />,
    content: <WhyChooseUsPanel />,
  },
  {
    id: "capacidad-instalada",
    label: "Capacidad instalada",
    icon: <BedDouble />,
    content: <CapacityPanel />,
  },
  { id: "crecimiento", label: "Crecimiento", icon: <TrendingUp />, content: <GrowthPanel /> },
];

export function PortfolioWhoWeAre() {
  return (
    <>
      <Section id="quienesSomos" spacing="default" aria-labelledby="who-title">
        <Container className="grid items-center gap-12 lg:grid-cols-12 lg:gap-16">
          <div className="flex flex-col gap-6 lg:col-span-6">
            <div className="flex flex-col gap-4">
              <Eyebrow>{whoWeAre.title}</Eyebrow>
              <Heading as="h2" id="who-title" size="xl" className="sm:text-5xl">
                {whoWeAre.subtitle}
              </Heading>
              <Text size="lead" tone="muted">
                {whoWeAre.description}
              </Text>
            </div>
            <ul className="flex flex-col gap-3">
              {whoWeAreTiles.map((tile) => {
                const Icon = tileIcons[tile.icon];
                return (
                  <li key={tile.label}>
                    <Link
                      href={tile.href}
                      className="group flex items-center gap-4 rounded-card border border-border bg-white p-4 shadow-card transition-shadow hover:shadow-card-hover"
                    >
                      <IconBox>
                        <Icon />
                      </IconBox>
                      <span className="flex flex-1 items-center justify-between gap-2 font-heading text-lg font-bold text-navy">
                        {tile.label}
                        <ArrowRight
                          aria-hidden="true"
                          className="size-5 shrink-0 text-primary transition-transform group-hover:translate-x-0.5 motion-reduce:transition-none"
                        />
                      </span>
                    </Link>
                  </li>
                );
              })}
            </ul>
          </div>
          <div className="relative lg:col-span-6">
            <div
              aria-hidden="true"
              className="absolute -right-4 -bottom-4 hidden size-2/3 rounded-[2.5rem] bg-brand-50 lg:block"
            />
            <div className="relative aspect-[5/4] overflow-hidden rounded-[2rem] shadow-card-hover lg:aspect-[4/5]">
              <Image
                src={whoWeAre.image.src}
                alt={whoWeAre.image.alt}
                fill
                // The 3:2 photo covers a 4:5 frame (5:4 on phones), so the height limits it:
                // ask for frame height × 1.5 of width, or the crop gets upscaled and blurry.
                sizes="(min-width: 1280px) 1080px, (min-width: 1024px) 85vw, 120vw"
                className="object-cover"
                priority
              />
            </div>
          </div>
        </Container>
      </Section>

      <Section tone="surface" spacing="default" aria-label="Más sobre la clínica">
        <Container>
          <Tabs items={tabs} label="Secciones de ¿Quiénes somos?" />
        </Container>
      </Section>
    </>
  );
}
