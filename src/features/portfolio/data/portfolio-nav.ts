import { serviceAreas } from "@/config/services";

import type { PortfolioNavLink, PortfolioServiceArea } from "../types";
import {
  portfolioHospitalizationSlugs,
  portfolioProgramSlugs,
  portfolioUnitSlugs,
} from "./portfolio-pages";
import { portfolioSpecialtySlugs } from "./portfolio-specialties";

// Anchors are absolute so the header works from the inner pages too, not only from the landing.
export const portfolioMainNav: PortfolioNavLink[] = [
  { label: "Inicio", href: "/portafolio/" },
  { label: "¿Quiénes somos?", href: "/portafolio/#quienesSomos" },
  { label: "Nueva infraestructura", href: "/portafolio/#Infraestructura" },
  { label: "Historias", href: "/portafolio/#Historia" },
];

export const portfolioServicesFooter: PortfolioNavLink[] = [
  { label: "Programas especiales", href: "/portafolio/programas/" },
  { label: "Ver todos los servicios", href: "/portafolio/#NuestrosServicios" },
];

// Same areas and services as the main site; each service links to its closest portfolio page.
export const portfolioServiceAreas: PortfolioServiceArea[] = serviceAreas.map(
  ({ id, label, services }) => ({
    id,
    label,
    links: services.map((service) => ({ label: service.label, href: service.portfolioHref })),
  }),
);

// A broken menu link must break the build, not the patient's navigation.
const publishedPortfolioHrefs = new Set<string>([
  ...portfolioUnitSlugs.map((slug) => `/portafolio/${slug}/`),
  ...portfolioHospitalizationSlugs.map((slug) => `/portafolio/hospitalizacion/${slug}/`),
  ...portfolioProgramSlugs.map((slug) => `/portafolio/programas/${slug}/`),
  ...portfolioSpecialtySlugs.map((slug) => `/portafolio/especialidades/${slug}/`),
]);

// The portfolio has no page for Otorrinolaringología, so it links to the main site.
const MAIN_SITE_SPECIALTY_PREFIX = "/servicios/especialidades/";

for (const area of portfolioServiceAreas) {
  for (const { label, href } of area.links) {
    const isPublished =
      publishedPortfolioHrefs.has(href) || href.startsWith(MAIN_SITE_SPECIALTY_PREFIX);
    if (!isPublished) {
      throw new Error(`Portafolio › Servicios por área › ${label}: destino inexistente ${href}`);
    }
  }
}

export const portfolioFooterNav: PortfolioNavLink[] = [
  { label: "Inicio", href: "/portafolio/" },
  { label: "¿Quiénes somos?", href: "/portafolio/#quienesSomos" },
  { label: "Nuestros servicios", href: "/portafolio/#NuestrosServicios" },
  { label: "Nueva infraestructura", href: "/portafolio/infraestructura/" },
  { label: "Contacto", href: "/portafolio/#contacto" },
];
