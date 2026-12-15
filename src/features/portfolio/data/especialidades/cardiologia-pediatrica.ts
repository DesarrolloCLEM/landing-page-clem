// Mirror of https://clinicalaesperanza.co/p-sub-cardiologia-pediatrica/

import type { PortfolioPageContent } from "../../types";

export const cardiologiaPediatricaPage: PortfolioPageContent = {
  title: "Cardiología Pediátrica",
  back: { label: "Volver a servicios", href: "/portafolio/consulta-externa/" },
  blocks: [
    {
      kind: "banner",
      image: {
        src: "/images/services/pediatria-portada.png",
        alt: "Médico auscultando el corazón de un niño sonriente",
      },
    },
    {
      kind: "feature",
      body: [
        "Cuidado especializado del corazón de los más pequeños. Diagnóstico oportuno, tratamiento avanzado y acompañamiento integral para cuidar cada latido de su corazón.",
      ],
    },
    {
      kind: "intro",
      title: "Cardiología Pediátrica",
    },
    {
      kind: "gallery",
      images: [
        {
          src: "/images/portafolio/pediatria-car.webp",
          alt: "Cardiología Pediátrica",
        },
      ],
    },
    {
      kind: "feature",
      title: "Especialistas en el corazón de tu hijo",
      body: [
        "En Clínica La Esperanza contamos con un equipo de cardiólogos pediátricos altamente capacitados y tecnología avanzada para evaluar, diagnosticar y tratar enfermedades del corazón en niños y adolescentes. Nuestro enfoque integral y humano nos permite brindar atención segura, personalizada y centrada en el bienestar de cada paciente y su familia.",
      ],
    },
    {
      kind: "cards",
      title: "¿Qué condiciones tratamos?",
      body: "Diagnóstico y tratamiento de enfermedades cardíacas congénitas y adquiridas en niños y adolescentes.",
      items: [
        {
          title: "Cardiopatías congénitas",
          body: "Evaluación y manejo de malformaciones cardíacas presentes desde el nacimiento.",
        },
        {
          title: "Arritmias",
          body: "Diagnóstico y tratamiento de alteraciones en el ritmo cardíaco.",
        },
        {
          title: "Insuficiencia cardíaca",
          body: "Manejo integral para mejorar la función cardíaca y la calidad de vida.",
        },
        {
          title: "Hipertensión pulmonar",
          body: "Diagnóstico y tratamiento especializado para esta condición.",
        },
        {
          title: "Evaluación predeportiva",
          body: "Valoración cardiológica para actividad física segura.",
        },
        {
          title: "Ecocardiograma pediátrico",
          body: "Estudios avanzados para visualizar la estructura y función del corazón.",
        },
        {
          title: "Seguimiento integral",
          body: "Control y acompañamiento continuo en cada etapa del crecimiento.",
        },
        {
          title: "Acompañamiento a familias",
          body: "Orientación y apoyo emocional durante todo el proceso.",
        },
      ],
    },
    {
      kind: "closing",
      title: "Atención especializada con calidad y confianza",
      body: "En Clínica La Esperanza ponemos a disposición de nuestros pacientes, empresas y aliados un servicio de Consulta Externa respaldado por talento humano, infraestructura moderna y un compromiso permanente con la excelencia en la atención.",
    },
  ],
};
