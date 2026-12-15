// Mirror of https://clinicalaesperanza.co/p-sub-medicina-fisica-y-rehabilitacion/

import type { PortfolioPageContent } from "../../types";

export const medicinaFisicaPage: PortfolioPageContent = {
  title: "Medicina Física y Rehabilitación",
  back: { label: "Volver a servicios", href: "/portafolio/consulta-externa/" },
  blocks: [
    {
      kind: "banner",
      image: {
        src: "/images/portafolio/ft.webp",
        alt: "Medicina Física y Rehabilitación",
      },
    },
    {
      kind: "intro",
      title: "Medicina Física y Rehabilitación",
      body: [
        "Atención especializada para recuperar la funcionalidad, mejorar la movilidad y favorecer la independencia en las actividades de la vida diaria.",
      ],
    },
    {
      kind: "feature",
      title: "Una nueva forma de avanzar",
    },
    {
      kind: "cards",
      items: [
        {
          title: "Tu recuperación tiene su propio ritmo",
          body: "Cada proceso de rehabilitación es diferente. Evaluamos tus capacidades y necesidades para establecer objetivos que se adapten a tu condición y a tu vida cotidiana.",
        },
      ],
    },
    {
      kind: "feature",
      title: "Cada avance cuenta.",
    },
    {
      kind: "cards",
      items: [
        {
          title: "Moverte mejor también es vivir mejor.",
          body: "Trabajamos para recuperar aquellas funciones que pueden verse afectadas por una enfermedad, lesión, cirugía o condición que limite tu movilidad.",
        },
      ],
      title: "El movimiento como punto de partida",
    },
    {
      kind: "feature",
      title: "Rehabilitación que se adapta a ti",
    },
    {
      kind: "feature",
      body: ["Evaluación", "Conocemos tus capacidades y limitaciones."],
    },
    {
      kind: "feature",
      body: ["Objetivos", "Definimos hacia dónde quieres llegar."],
    },
    {
      kind: "feature",
      body: ["Evolución", "Adaptamos el proceso a tus avances."],
    },
    {
      kind: "closing",
      title: "Empieza a recuperar tu movimiento",
      body: "Agenda una valoración en Medicina Física y Rehabilitación.",
    },
  ],
};
