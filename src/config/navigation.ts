import { getPublishedPortfolios } from "./packages";
import { packageHref } from "./packages/href";
import { serviceAreas } from "./services";

export type NavLink = {
  label: string;
  href: string;
  /** Opens outside the site (WhatsApp, redes...). */
  external?: boolean;
};

/** Titled block of links inside a mega menu panel. */
export type NavGroup = { id: string; label: string; links: NavLink[] };

/** `groups` render as titled columns; `children` are plain links (the panel footer when both exist). */
export type NavItem = NavLink & { children?: NavLink[]; groups?: NavGroup[] };

export const mainNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  {
    label: "Sobre nosotros",
    href: "/sobre-nosotros/",
    children: [
      { label: "Sobre nosotros", href: "/sobre-nosotros/" },
      { label: "Políticas institucionales", href: "/politicas-institucionales/" },
      { label: "Organigrama", href: "/organigrama/" },
      { label: "Comité", href: "/comite/" },
      { label: "Informes financieros", href: "/informes-financieros/" },
      { label: "Reportes de área", href: "/reportes-de-area/" },
      { label: "Indicadores", href: "/indicadores/" },
      { label: "Nuestras proyecciones", href: "/nuestras-proyecciones/" },
    ],
  },
  {
    label: "Nuestros servicios",
    href: "/servicios/",
    groups: serviceAreas.map(({ id, label, services }) => ({
      id,
      label,
      links: services.map((service) => ({ label: service.label, href: service.href })),
    })),
    children: [
      { label: "Programas especiales", href: "/servicios/programas/" },
      { label: "Todos los servicios", href: "/servicios/" },
    ],
  },
  {
    label: "Paquetes integrales",
    href: "/paquetes-integrales/",
    children: [
      { label: "Todos los paquetes", href: "/paquetes-integrales/" },
      ...getPublishedPortfolios().map(({ name, slug }) => ({
        label: name,
        href: packageHref(slug),
      })),
    ],
  },
  {
    label: "Usuarios",
    href: "/usuarios/",
    children: [
      { label: "Usuarios", href: "/usuarios/" },
      { label: "Deberes y derechos", href: "/deberes-y-derechos/" },
      {
        label: "Felicitaciones, sugerencias, quejas y reclamos",
        href: "/felicitaciones-sugerencias-quejas-y-reclamos/",
      },
      { label: "Preguntas frecuentes", href: "/preguntas-frecuentes/" },
    ],
  },
  { label: "Agenda", href: "/agenda/" },
  { label: "Contacto", href: "/contacto/" },
];

export const appointmentLink: NavLink = { label: "Solicitar cita", href: "/agenda/" };

export const footerNav: NavLink[] = [
  { label: "Inicio", href: "/" },
  { label: "Sobre nosotros", href: "/sobre-nosotros/" },
  { label: "Nuestros servicios", href: "/servicios/" },
  { label: "Agenda", href: "/agenda/" },
  { label: "Contacto", href: "/contacto/" },
];

export const footerLegalNav: NavLink[] = [
  { label: "Deberes y derechos", href: "/deberes-y-derechos/" },
  { label: "Políticas institucionales", href: "/politicas-institucionales/" },
  { label: "Tratamiento de datos personales", href: "/politica-de-tratamiento-de-datos/" },
  { label: "PQRS", href: "/felicitaciones-sugerencias-quejas-y-reclamos/" },
];
