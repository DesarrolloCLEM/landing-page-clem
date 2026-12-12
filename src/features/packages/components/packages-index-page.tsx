import { Container, CtaBand, Grid, PageHeader, Section } from "@/components/layout";
import { Text } from "@/components/ui";
import { getPublishedPortfolios } from "@/config/packages";

import { packagesCopy } from "../data/packages-copy";
import { PortfolioCard } from "./portfolio-card";

export function PackagesIndexPage() {
  const portfolios = getPublishedPortfolios();
  const { index } = packagesCopy;

  return (
    <>
      <PageHeader
        title={index.title}
        description={index.description}
        breadcrumbs={[{ label: index.breadcrumbHome, href: "/" }, { label: index.title }]}
      />
      <Section aria-label={index.listLabel}>
        <Container className="flex flex-col gap-8">
          <Grid as="ul" cols={3} gap="lg">
            {portfolios.map((portfolio) => (
              <li key={portfolio.slug}>
                <PortfolioCard portfolio={portfolio} />
              </li>
            ))}
          </Grid>
          <Text size="small" tone="muted">
            {index.priceNote}
          </Text>
        </Container>
      </Section>
      <CtaBand />
    </>
  );
}
