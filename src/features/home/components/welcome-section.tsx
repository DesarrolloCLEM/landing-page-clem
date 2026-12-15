import { Activity, HeartPulse, Scissors, Siren, type LucideIcon } from "lucide-react";

import { Container, Section } from "@/components/layout";
import { Heading, IconBox, SectionHeading, StatCard, Text } from "@/components/ui";
import { type CapacityId, installedCapacity } from "@/config/stats";

import { welcome } from "../data/home";

// The home shows the total plus three figures so the block matches the short welcome text
// (decision of 2026-12-14). Icons are matched by stable id so `config/stats.ts` stays free of
// presentation; the other pages that use `installedCapacity` still show every figure.
const capacityIcons: Partial<Record<CapacityId, LucideIcon>> = {
  icuBeds: HeartPulse,
  erCubicles: Siren,
  operatingRooms: Scissors,
};

const [totalCapacity, ...rest] = installedCapacity;
const capacityHighlights = rest.filter((stat) => stat.id in capacityIcons);

export function WelcomeSection() {
  return (
    <Section aria-labelledby="welcome-title">
      <Container className="grid items-start gap-12 lg:grid-cols-2">
        <div className="flex flex-col gap-5">
          <SectionHeading titleId="welcome-title" eyebrow={welcome.eyebrow} title={welcome.title} />
          <Text size="lead" tone="muted">
            {welcome.text}
          </Text>
        </div>
        <div className="flex flex-col gap-5">
          <Heading as="h3" size="sm">
            {welcome.statsTitle}
          </Heading>
          {totalCapacity && (
            <div className="flex items-center gap-5 rounded-card bg-linear-to-br from-primary to-navy p-5 text-white shadow-card [--color-emphasis:white] [--color-muted:var(--color-brand-100)] sm:px-7 sm:py-6">
              <IconBox size="lg" className="bg-white/15 text-white">
                <Activity />
              </IconBox>
              <dl>
                <StatCard
                  value={totalCapacity.value}
                  label={totalCapacity.label}
                  className="[&_dd]:text-5xl sm:[&_dd]:text-6xl"
                />
              </dl>
            </div>
          )}
          <ul className="motion-stagger grid grid-cols-3 gap-3 sm:gap-4">
            {capacityHighlights.map((stat) => {
              const Icon = capacityIcons[stat.id] ?? Activity;
              return (
                <li
                  key={stat.id}
                  className="flex flex-col gap-3 rounded-card border border-border bg-white p-4 shadow-card sm:p-5"
                >
                  <IconBox>
                    <Icon />
                  </IconBox>
                  <dl>
                    <StatCard value={stat.value} label={stat.label} />
                  </dl>
                </li>
              );
            })}
          </ul>
        </div>
      </Container>
    </Section>
  );
}
