import {
  Activity,
  BedDouble,
  Baby,
  HeartPulse,
  Scissors,
  Siren,
  type LucideIcon,
} from "lucide-react";

import { Container, Section } from "@/components/layout";
import { Heading, IconBox, SectionHeading, StatCard, Text } from "@/components/ui";
import { installedCapacity } from "@/config/stats";
import { cn } from "@/lib/cn";

import { welcome } from "../data/home";

// Icons are matched by label so `config/stats.ts` stays free of presentation.
const capacityIcons: Record<string, LucideIcon> = {
  "Camas de hospitalización adultos": BedDouble,
  "Camas de pediatría": Baby,
  "Camas UCI/UCIM adultos": HeartPulse,
  "Cubículos de urgencias": Siren,
  "Salas de cirugía": Scissors,
};

// The first figure is the total; the others are its breakdown.
const [totalCapacity, ...capacityBreakdown] = installedCapacity;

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
            <div className="flex items-center gap-5 rounded-card bg-linear-to-br from-primary to-navy p-6 text-white shadow-card [--color-emphasis:white] [--color-muted:var(--color-brand-100)] sm:p-8">
              <IconBox size="lg" className="bg-white/15 text-white">
                <Activity />
              </IconBox>
              <dl>
                <StatCard
                  value={totalCapacity.value}
                  label={totalCapacity.label}
                  className="[&_dd]:text-6xl sm:[&_dd]:text-7xl"
                />
              </dl>
            </div>
          )}
          <ul className="motion-stagger grid grid-cols-2 gap-3 sm:grid-cols-6 sm:gap-4">
            {capacityBreakdown.map((stat, index) => {
              const Icon = capacityIcons[stat.label] ?? Activity;
              return (
                <li
                  key={stat.label}
                  className={cn(
                    "flex flex-col gap-4 rounded-card border border-border bg-white p-4 shadow-card sm:p-5",
                    // Five figures: 2+2+1 on phones and 3+2 from sm, with no lone card in the last row.
                    "max-sm:last:col-span-2",
                    index < 3 ? "sm:col-span-2" : "sm:col-span-3",
                  )}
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
