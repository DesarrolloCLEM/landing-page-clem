import { ChevronRight, type LucideIcon } from "lucide-react";
import type { ReactNode } from "react";

import { cn } from "@/lib/cn";

import { Heading, type HeadingLevel } from "./heading";
import { IconBox } from "./icon-box";

export type ProcessStep = {
  title: ReactNode;
  description?: ReactNode;
  icon?: LucideIcon;
};

export type ProcessStepsProps = {
  steps: ProcessStep[];
  /** Heading level of each step title; pick the one under the section heading. */
  titleAs?: HeadingLevel;
  /** Prefix of the visible "Paso 1" label. */
  stepLabel?: string;
  className?: string;
};

/** Ordered list of steps: vertical on mobile, one row from `lg`. */
export function ProcessSteps({
  steps,
  titleAs = "h3",
  stepLabel = "Paso",
  className,
}: ProcessStepsProps) {
  return (
    <ol className={cn("grid gap-4 lg:auto-cols-fr lg:grid-flow-col lg:gap-5", className)}>
      {steps.map((step, index) => {
        const Icon = step.icon;
        return (
          <li
            key={index}
            className="relative flex flex-col gap-3 rounded-card border border-border bg-white p-6 shadow-card"
          >
            {Icon && (
              <IconBox>
                <Icon />
              </IconBox>
            )}
            <p className="font-heading text-xs font-bold tracking-widest text-emphasis uppercase">
              {stepLabel} {index + 1}
            </p>
            <Heading as={titleAs} size="sm">
              {step.title}
            </Heading>
            {step.description && (
              <p className="text-sm leading-relaxed text-muted">{step.description}</p>
            )}
            {index < steps.length - 1 && (
              <ChevronRight
                aria-hidden="true"
                className="absolute top-1/2 -right-4 z-10 hidden size-6 -translate-y-1/2 rounded-full bg-white text-primary shadow-card lg:block"
              />
            )}
          </li>
        );
      })}
    </ol>
  );
}
