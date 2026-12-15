import { ArrowRight, Mail, MapPin, Phone } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Container, Grid, Section } from "@/components/layout";
import { Badge, Heading, Text } from "@/components/ui";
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
          <ul className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {expansionHighlights.map((stat) => (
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
              <Phone aria-hidden="true" className="size-4 shrink-0" />
              <a href={contact.phone.href} className="hover:underline">
                {contact.phone.label}
              </a>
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
