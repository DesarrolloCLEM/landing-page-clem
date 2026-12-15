// Mirror of https://clinicalaesperanza.co/p-infraestructura/
// Figures are the official ones delivered by the clinic on 2026-12-14.

import type { PortfolioPageContent } from "../../types";

export const infraestructuraPage: PortfolioPageContent = {
  title: "Construyendo el futuro de tu salud",
  back: { label: "Volver a servicios", href: "/portafolio/" },
  blocks: [
    {
      kind: "banner",
      image: {
        src: "/images/portafolio/xxa.webp",
        alt: "Render del proyecto de expansión de Clínica La Esperanza",
      },
    },
    {
      kind: "intro",
      title: "Construyendo el futuro de tu salud",
      subtitle:
        "Un proyecto de expansión que fortalecerá nuestra capacidad instalada y la atención para miles de familias.",
    },
    {
      kind: "stats",
      title: "Expansión y crecimiento",
      items: [
        { value: "107", title: "Capacidad actual", body: "camas habilitadas" },
        { value: "7.285 m²", title: "Parte nueva", body: "y en construcción" },
        { value: "12.537 m²", title: "Área total", body: "construida" },
        { value: "236", title: "Proyección total", body: "camas proyectadas" },
      ],
    },
    {
      kind: "feature",
      body: [
        "Las capacidades proyectadas estarán disponibles conforme avance el proceso de dotación, habilitación y puesta en operación de cada servicio.",
      ],
    },
    {
      kind: "feature",
      title: "Ampliación y proyección",
      image: {
        src: "/images/portafolio/1-5-2-1290x725.webp",
        alt: "Render de la nueva torre de Clínica La Esperanza",
      },
      body: [
        "Nuestra gestión se orienta al mejoramiento continuo, la innovación y el fortalecimiento de las capacidades institucionales, consolidando una oferta de servicios que responde a los desafíos actuales del sector salud.",
        "Avanzamos en el fortalecimiento de nuestra infraestructura, tecnología y talento humano para ofrecer una atención más integral, segura y oportuna, con una visión de futuro y nuevas posibilidades para nuestros pacientes.",
      ],
    },
    {
      kind: "gallery",
      title: "Galería del proyecto",
      images: [
        {
          src: "/images/portafolio/diseno-sin-titulo.webp",
          alt: "Fachada de Clínica La Esperanza",
        },
        {
          src: "/images/portafolio/chatgpt-image-27-ago-2026-15_56_10-1024x683.webp",
          alt: "Render de una habitación de la nueva torre",
        },
        {
          src: "/images/portafolio/chatgpt-image-27-ago-2026-14_44_38-1024x683.webp",
          alt: "Render de un área asistencial de la nueva torre",
        },
        {
          src: "/images/portafolio/chatgpt-image-27-ago-2026-15_53_02-1024x683.webp",
          alt: "Render de la recepción de la nueva torre",
        },
        {
          src: "/images/portafolio/chatgpt-image-27-ago-2026-14_48_58-1-1024x683.webp",
          alt: "Render exterior de la nueva torre",
        },
      ],
    },
    {
      kind: "comparison",
      title: "Así crecerá nuestra capacidad",
      rowHeader: "Servicio",
      columns: ["Camas actuales", "Ampliación", "Proyección total"],
      rows: [
        { feature: "Hospitalización General", values: ["26", "35", "61"] },
        { feature: "Hospitalización Cuarto Piso", values: ["34", "35", "69"] },
        { feature: "Cuidados Intensivos Adultos", values: ["12", "15", "27"] },
        { feature: "Cuidados Intermedios Adultos", values: ["2", "12", "14"] },
        { feature: "Cuidados Intensivos Neonatal", values: ["26", "24", "50"] },
        { feature: "Cuidados Intensivos Pediátricos", values: ["7", "8", "15"] },
        { feature: "Total", values: ["107", "129", "236"] },
      ],
    },
    {
      kind: "groups",
      title: "Detalles del proyecto de ampliación",
      items: [
        { title: "Parte antigua", body: "5.252 m² construidos." },
        { title: "Parte nueva y en construcción", body: "7.285 m²." },
        {
          title: "Área total construida",
          body: "12.537 m², sumatoria de la parte antigua (5.252 m²) y la parte nueva y en construcción (7.285 m²).",
        },
      ],
    },
    {
      kind: "feature",
      body: ["Área sin construir — Lote para parqueadero: 1.988,5 m²."],
    },
    {
      kind: "closing",
      title: "Un futuro con más capacidad para cuidar de ti",
      body: "Conoce más sobre nuestro compromiso de seguir creciendo para brindarte una mejor atención.",
    },
  ],
};
