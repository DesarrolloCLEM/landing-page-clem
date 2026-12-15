import { ArrowRight } from "lucide-react";
import Link from "next/link";
import type { ReactNode } from "react";

import { Container, Section } from "@/components/layout";
import { Heading, Text } from "@/components/ui";

export type Tone = "white" | "surface";

export function BlockHeading({ title, body, id }: { title?: string; body?: string; id?: string }) {
  if (!title && !body) return null;
  return (
    <div className="flex flex-col gap-3">
      {title ? (
        <Heading as="h2" id={id} size="xl" className="motion-reveal">
          {title}
        </Heading>
      ) : null}
      {body ? (
        <Text size="lead" tone="muted" className="max-w-3xl">
          {body}
        </Text>
      ) : null}
    </div>
  );
}

export function BlockCta({ cta }: { cta: { label: string; href: string } }) {
  return (
    <div>
      <Link
        href={cta.href}
        className="inline-flex min-h-11 items-center gap-1 font-semibold text-emphasis hover:underline"
      >
        {cta.label}
        <ArrowRight aria-hidden="true" className="size-4" />
      </Link>
    </div>
  );
}

/** Section of a block: tone, optional heading (labelled by it) and the block body. */
export function BlockFrame({
  tone,
  id,
  title,
  body,
  children,
}: {
  tone: Tone;
  id: string;
  title?: string;
  body?: string;
  children: ReactNode;
}) {
  const titleId = title ? `${id}-title` : undefined;
  return (
    <Section tone={tone} spacing="compact" aria-labelledby={titleId}>
      <Container className="flex flex-col gap-8">
        <BlockHeading id={titleId} title={title} body={body} />
        {children}
      </Container>
    </Section>
  );
}
