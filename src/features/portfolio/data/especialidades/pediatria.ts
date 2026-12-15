// Mirror of https://clinicalaesperanza.co/p-pediatria-2/

import type { PortfolioPageContent } from "../../types";

export const pediatriaPage: PortfolioPageContent = {
  title: "Pediatría",
  back: { label: "Volver a servicios", href: "/portafolio/consulta-externa/" },
  blocks: [
    {
      kind: "banner",
      image: {
        src: "/images/services/pediatria-portada.png",
        alt: "Madre e hija en la consulta pediátrica",
      },
    },
    {
      kind: "feature",
      body: [
        "En Clínica La Esperanza ofrecemos un servicio de Pediatría orientado a la prevención, el diagnóstico, el tratamiento y el seguimiento de la salud infantil, brindando una atención cercana, segura y humanizada.",
      ],
    },
    {
      kind: "intro",
      title: "Pediatría",
    },
    {
      kind: "feature",
      title: "Consultorios cómodos y adecuados para la atención infantil",
      body: [
        "Nuestros consultorios brindan un ambiente cómodo, seguro y acogedor para que cada niño reciba una atención especializada en espacios diseñados para favorecer su bienestar y el de su familia.",
      ],
    },
    {
      kind: "bullets",
      items: [
        "Cardiología Pediátrica",
        "Neumología pediátrica",
        "Infectología pediátrica",
        "Hemato-oncología pediátrica",
        "Endocrinología pediátrica",
        "Neurocirugía pediátrica",
        "Oftalmología pediátrica",
        "Cirugía pediátrica",
      ],
    },
    {
      kind: "cards",
      items: [
        {
          title: "UCI Adultos",
        },
      ],
    },
    {
      kind: "closing",
      title: "Cuidamos su salud desde el comienzo",
      body: "Agenda una valoración pediátrica y acompaña cada etapa de su crecimiento con el respaldo de nuestros especialistas",
    },
  ],
};
