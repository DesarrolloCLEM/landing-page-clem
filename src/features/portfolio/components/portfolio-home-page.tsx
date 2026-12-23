import { ArrowRight, BedDouble, Building2, Construction, Mail, MapPin } from "lucide-react";
import { Fragment } from "react";
import Image from "next/image";
import Link from "next/link";

import { Container, Grid, Section } from "@/components/layout";
import { Badge, ExternalLink, Heading, IconBox, SocialIcon, Text } from "@/components/ui";
import { contact, siteConfig } from "@/config/site";

import {
  contactClosing,
  expansionHighlights,
  newInfrastructure,
  serviceCards,
  servicesIntro,
  stories,
  storiesIntro,
} from "../data/portfolio-home";
import { PortfolioHero } from "./portfolio-hero";
import { PortfolioWhoWeAre } from "./portfolio-who-we-are";

export function PortfolioHomePage() {
  return (
    <>
      <PortfolioHero />

      <PortfolioWhoWeAre />

      <Section
        id="NuestrosServicios"
        spacing="default"
        // Brand tint instead of surface: it follows the grey tabs band and needs its own color.
        className="bg-brand-50"
        aria-labelledby="services-title"
      >
        <Container className="flex flex-col gap-10">
          <div className="flex flex-col gap-3">
            <Heading as="h2" id="services-title" size="xl">
              Nuestros servicios
            </Heading>
            <Text size="lead" tone="muted" className="max-w-3xl">
              {servicesIntro}
            </Text>
          </div>

          <Grid as="ul" cols={4} gap="md">
            {serviceCards.map((card) => (
              <li key={card.href}>
                <Link
                  href={card.href}
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <div className="relative aspect-[3/2]">
                    <Image
                      src={card.image.src}
                      alt={card.image.alt}
                      fill
                      sizes="(min-width: 1024px) 25vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <h3 className="flex flex-1 items-center justify-between gap-2 p-5 font-heading text-lg font-bold text-navy">
                    {card.title}
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 shrink-0 text-primary transition-transform group-hover:translate-x-0.5"
                    />
                  </h3>
                </Link>
              </li>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section id="Infraestructura" spacing="default" aria-labelledby="growth-title">
        <Container className="flex flex-col gap-10">
          <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-14">
            <div className="flex flex-col items-start gap-5">
              <Heading as="h2" id="growth-title" size="xl" className="lg:text-5xl">
                {newInfrastructure.title}
              </Heading>
              <Text size="lead" tone="muted">
                {newInfrastructure.description}
              </Text>
              <Link
                href="/portafolio/infraestructura/"
                className="inline-flex min-h-11 items-center gap-1 font-semibold text-emphasis hover:underline"
              >
                Conoce más sobre el proyecto
                <ArrowRight aria-hidden="true" className="size-4" />
              </Link>
            </div>
            {/* The photo is 1672 px wide: it never shows above 836 px (half its width). */}
            <div className="relative aspect-[16/9] w-full max-w-[52rem] overflow-hidden rounded-[1.75rem] shadow-card-hover lg:justify-self-end">
              <Image
                src={newInfrastructure.image.src}
                alt={newInfrastructure.image.alt}
                fill
                sizes="(min-width: 1280px) 600px, (min-width: 1024px) 45vw, 100vw"
                className="object-cover"
              />
            </div>
          </div>
          <ExpansionHighlights />
        </Container>
      </Section>

      <Section id="Historia" tone="surface" spacing="default" aria-labelledby="stories-title">
        <Container className="flex flex-col gap-8">
          <div className="flex flex-col gap-3">
            <Heading as="h2" id="stories-title" size="xl">
              Historias que inspiran
            </Heading>
            <Text tone="muted" className="max-w-3xl">
              {storiesIntro}
            </Text>
          </div>
          <Grid as="ul" cols={3} gap="md">
            {stories.map((story) => (
              <li key={story.title}>
                <Link
                  href={story.href}
                  className="group flex h-full flex-col overflow-hidden rounded-card border border-border bg-white shadow-card transition-shadow hover:shadow-card-hover"
                >
                  <div className="relative aspect-video">
                    <Image
                      src={story.image.src}
                      alt={story.image.alt}
                      fill
                      sizes="(min-width: 1024px) 33vw, (min-width: 640px) 50vw, 100vw"
                      className="object-cover transition-transform duration-300 group-hover:scale-105 motion-reduce:transition-none"
                    />
                  </div>
                  <div className="flex flex-1 flex-col items-start gap-2 p-5">
                    <Badge tone="primary">{story.tag}</Badge>
                    <h3 className="font-heading text-lg font-bold text-navy">{story.title}</h3>
                    <p className="text-sm leading-relaxed text-ink-muted">{story.description}</p>
                  </div>
                </Link>
              </li>
            ))}
          </Grid>
        </Container>
      </Section>

      <Section id="contacto" tone="navy" spacing="default" aria-labelledby="contact-title">
        <Container className="flex flex-col items-center gap-6 text-center">
          <Heading as="h2" id="contact-title" size="xl">
            Contacto
          </Heading>
          <Text size="lead" className="max-w-2xl">
            {contactClosing}
          </Text>
          <address className="flex flex-col gap-3 text-white/85 not-italic">
            <p className="flex items-center justify-center gap-2">
              <MapPin aria-hidden="true" className="size-4 shrink-0" />
              {contact.address.full}
            </p>
            <p className="flex items-center justify-center gap-2">
              <Mail aria-hidden="true" className="size-4 shrink-0" />
              <a href={contact.email.href} className="hover:underline">
                {contact.email.label}
              </a>
            </p>
            <p className="flex items-center justify-center gap-2">
              <SocialIcon network="whatsapp" className="size-4 shrink-0" />
              <ExternalLink href={contact.whatsapp.href} className="hover:underline">
                {contact.whatsapp.label}
              </ExternalLink>
            </p>
          </address>
          <p className="text-sm text-white/60">
            {siteConfig.name} · {siteConfig.tagline}
          </p>
        </Container>
      </Section>
    </>
  );
}

const toNumber = (value: string) => Number(value.replace(/\D/g, ""));

// The four figures of the clinic in the order of `expansionHighlights`: current beds, new
// area, total area and projected beds. Beds tell a growth story (current → projected), areas back it up.
function ExpansionHighlights() {
  const [current, newArea, totalArea, projected] = expansionHighlights;
  if (!current || !newArea || !totalArea || !projected) return null;
  const share = Math.round((toNumber(current.value) / toNumber(projected.value)) * 100);

  return (
    <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr] lg:gap-6">
      <div className="relative isolate flex flex-col gap-6 overflow-hidden rounded-[2rem] bg-linear-to-br from-primary to-navy p-6 text-white shadow-card sm:p-8">
        <div
          aria-hidden="true"
          className="absolute -top-16 -right-16 -z-10 size-56 rounded-full bg-white/10"
        />
        <div className="flex items-center gap-3">
          <IconBox className="bg-white/15 text-white">
            <BedDouble />
          </IconBox>
          <p className="font-heading font-bold text-brand-100">Camas</p>
        </div>
        <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:gap-x-6">
          {[current, projected].map((stat, index) => (
            <Fragment key={stat.caption}>
              {index > 0 && (
                <ArrowRight
                  aria-hidden="true"
                  className="size-7 shrink-0 rotate-90 text-brand-100 sm:mb-8 sm:size-8 sm:rotate-0"
                />
              )}
              <p className="flex flex-col gap-1">
                <span className="text-sm text-brand-100">{stat.caption}</span>
                <span className="font-heading text-5xl font-extrabold sm:text-6xl">
                  {stat.value}
                </span>
                {stat.label ? <span className="text-sm text-brand-100">{stat.label}</span> : null}
              </p>
            </Fragment>
          ))}
        </div>
        {/* Decorative: today's beds as a share of the projected capacity. */}
        <div aria-hidden="true" className="h-3 overflow-hidden rounded-full bg-white/15">
          <div className="h-full rounded-full bg-white" style={{ width: `${share}%` }} />
        </div>
      </div>

      <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1 lg:gap-6">
        {[
          { stat: newArea, Icon: Construction },
          { stat: totalArea, Icon: Building2 },
        ].map(({ stat, Icon }) => (
          <li
            key={stat.caption}
            className="flex items-start gap-4 rounded-[1.5rem] border border-border bg-white p-6 shadow-card"
          >
            <IconBox>
              <Icon />
            </IconBox>
            <p className="flex flex-col gap-1">
              <span className="font-heading text-4xl font-extrabold text-navy">{stat.value}</span>
              <span className="text-ink-muted">{stat.caption}</span>
            </p>
          </li>
        ))}
      </ul>
    </div>
  );
}
