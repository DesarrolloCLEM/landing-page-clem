// Mirror of https://clinicalaesperanza.co/p-sub-radiologia/

import type { PortfolioPageContent } from "../../types";

export const radiologiaPage: PortfolioPageContent = {
  title: "Radiología",
  back: { label: "Volver a servicios", href: "/portafolio/consulta-externa/" },
  blocks: [
    {
      kind: "banner",
      image: {
        src: "/images/services/diagnostico-2.png",
        alt: "Tecnólogo programando el tomógrafo",
      },
    },
    {
      kind: "intro",
      title: "Radiología",
      body: [
        "Servicios de diagnóstico por imágenes para apoyar la detección, evaluación y seguimiento de diferentes condiciones de salud.",
      ],
    },
    {
      kind: "feature",
      title: "Tecnología y precisión diagnóstica",
      body: [
        "Contamos con tecnología especializada para obtener imágenes claras y apoyar decisiones médicas oportunas.",
      ],
      image: {
        src: "/images/services/especialidades/radiologia.png",
        alt: "Tecnólogo posicionando el equipo de rayos X para una radiografía de tobillo",
      },
    },
    {
      kind: "feature",
      title: "Diagnóstico a través de imágenes",
      body: [
        "Nuestros estudios ayudan a evaluar diferentes condiciones de salud con precisión y acompañamiento profesional.",
      ],
    },
    {
      kind: "cards",
      items: [
        {
          title: "Radiografía",
          body: "Evaluación e intervención psicológica orientada al manejo de dificultades emocionales, conductuales y relacionales, favoreciendo el bienestar y las herramientas personales para afrontar diferentes situaciones.",
        },
        {
          title: "Ecografía",
          body: "Evaluación e intervención psicológica orientada al manejo de dificultades emocionales, conductuales y relacionales, favoreciendo el bienestar y las herramientas personales para afrontar diferentes situaciones.",
        },
      ],
    },
    {
      kind: "feature",
      title: "Precisión en cada imagen",
      body: [
        "Cada estudio se realiza con atención a tus necesidades y con el respaldo de un equipo especializado.",
      ],
    },
    {
      kind: "closing",
      title: "¿Necesitas un estudio diagnóstico?",
      body: "Consulta nuestros servicios de Radiología y agenda tu estudio.",
    },
  ],
};
