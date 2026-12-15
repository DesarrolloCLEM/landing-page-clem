import { allServices } from "./catalog";

/** Where a service link goes on each site. */
type Destination = { href: string; portfolioHref: string };

export type AreaService = { label: string } & Destination;

export type ServiceArea = {
  id: string;
  label: string;
  services: AreaService[];
};

const unit = (slug: string): Destination => ({
  href: `/servicios/${slug}/`,
  portfolioHref: `/portafolio/${slug}/`,
});

const specialty = (slug: string): Destination => ({
  href: `/servicios/especialidades/${slug}/`,
  portfolioHref: `/portafolio/especialidades/${slug}/`,
});

const hospitalization = (slug: string): Destination => ({
  href: `/servicios/hospitalizacion/${slug}/`,
  portfolioHref: `/portafolio/hospitalizacion/${slug}/`,
});

const program = (slug: string): Destination => ({
  href: `/servicios/programas/${slug}/`,
  portfolioHref: `/portafolio/programas/${slug}/`,
});

// The seven critical-care services share the section that lists the units.
const criticalCare: Destination = {
  href: "/servicios/cuidado-critico/#unidades",
  portfolioHref: "/portafolio/cuidado-critico/",
};

const service = (label: string, destination: Destination): AreaService => ({
  label,
  ...destination,
});

const internalMedicine = specialty("medicina-interna");
const generalSurgery = specialty("cirugia-general");
const cardiovascularSurgery = specialty("cirugia-cardiovascular");
const maxillofacialSurgery = specialty("cirugia-maxilofacial");
const orthopedics = specialty("ortopedia-y-traumatologia");
const gynecology: Destination = {
  href: "/servicios/especialidades/ginecologia-y-obstetricia/",
  portfolioHref: "/portafolio/ginecologia-y-obstetricia/",
};
const pediatrics = specialty("pediatria");
const outpatient = unit("consulta-externa");
const diagnosticSupport = unit("diagnostico-y-apoyo-terapeutico");

/**
 * Single source of the 9 service areas shown in both menus ("Servicios por área",
 * Clínica La Esperanza). Services without their own page link to the closest one.
 */
export const serviceAreas: ServiceArea[] = [
  {
    id: "atencion-hospitalaria-y-critica",
    label: "Atención hospitalaria y crítica",
    services: [
      service("Urgencias", unit("urgencias")),
      service("Hospitalización adultos", unit("hospitalizacion")),
      service("Hospitalización pediátrica", hospitalization("pediatrica")),
      service("Cuidado básico neonatal", criticalCare),
      service("Cuidado intermedio adultos", criticalCare),
      service("Cuidado intermedio pediátrico", criticalCare),
      service("Cuidado intermedio neonatal", criticalCare),
      service("Cuidado intensivo adultos", criticalCare),
      service("Cuidado intensivo pediátrico", criticalCare),
      service("Cuidado intensivo neonatal", criticalCare),
    ],
  },
  {
    id: "salud-cardiovascular",
    label: "Salud cardiovascular",
    services: [
      service("Cardiología", internalMedicine),
      service("Cirugía cardiovascular", cardiovascularSurgery),
      service("Cirugía vascular y angiológica", cardiovascularSurgery),
    ],
  },
  {
    id: "medicina-especializada-del-adulto",
    label: "Medicina especializada del adulto",
    services: [
      service("Medicina general", outpatient),
      service("Medicina interna", internalMedicine),
      service("Hematología", internalMedicine),
      service("Dermatología", specialty("dermatologia")),
      service("Gastroenterología", internalMedicine),
      service("Nefrología", internalMedicine),
      service("Reumatología", internalMedicine),
      service("Enfermería", outpatient),
      service("Vacunación", outpatient),
      service("Nutrición y dietética", specialty("nutricion-y-dieta")),
    ],
  },
  {
    id: "especialidades-quirurgicas",
    label: "Especialidades quirúrgicas",
    services: [
      service("Cirugía general", generalSurgery),
      service("Cirugía gastrointestinal", generalSurgery),
      service("Cirugía hepatobiliar y pancreática", generalSurgery),
      service("Cirugía de tórax", {
        href: "/servicios/especialidades/cirugia-de-torax/",
        portfolioHref: "/portafolio/especialidades/cirugia-general/",
      }),
      service("Cirugía plástica y estética", specialty("cirugia-plastica-y-reconstructiva")),
      service("Cirugía maxilofacial", maxillofacialSurgery),
      service("Cirugía oral", maxillofacialSurgery),
      service("Urología", specialty("urologia")),
      service("Oftalmología", specialty("oftalmologia")),
      // The portfolio has no page for it, so it links to the main site (as before).
      service("Otorrinolaringología", {
        href: "/servicios/especialidades/otorrinolaringologia/",
        portfolioHref: "/servicios/especialidades/otorrinolaringologia/",
      }),
      service("Anestesiología", specialty("anestesiologia")),
    ],
  },
  {
    id: "ortopedia-y-salud-musculoesqueletica",
    label: "Ortopedia y salud musculoesquelética",
    services: [
      service("Ortopedia y traumatología", orthopedics),
      service("Cirugía de la mano", orthopedics),
    ],
  },
  {
    id: "neurociencias-y-salud-mental",
    label: "Neurociencias y salud mental",
    services: [
      service("Neurología", specialty("neurologia")),
      service("Neurocirugía", specialty("neurocirugia")),
      service("Psicología", specialty("salud-mental")),
    ],
  },
  {
    id: "salud-integral-de-la-mujer",
    label: "Salud integral de la mujer",
    services: [
      service("Ginecobstetricia", gynecology),
      service("Cirugía ginecológica y laparoscópica", gynecology),
      service("Atención del parto", program("nace-con-esperanza")),
      service("Mastología", gynecology),
      service("Cirugía mamaria", gynecology),
    ],
  },
  {
    id: "pediatria-especializada",
    label: "Pediatría especializada",
    services: [
      service("Pediatría", pediatrics),
      service("Cirugía pediátrica", {
        href: "/servicios/especialidades/cirugia-pediatrica/",
        portfolioHref: "/portafolio/especialidades/pediatria/",
      }),
      service("Cardiología pediátrica", specialty("cardiologia-pediatrica")),
      service("Endocrinología pediátrica", pediatrics),
      service("Infectología pediátrica", pediatrics),
      service("Nefrología pediátrica", pediatrics),
      service("Neumología pediátrica", pediatrics),
    ],
  },
  {
    id: "diagnostico-rehabilitacion-y-apoyo-terapeutico",
    label: "Diagnóstico, rehabilitación y apoyo terapéutico",
    services: [
      service("Laboratorio clínico", diagnosticSupport),
      service("Toma de muestras de laboratorio clínico", diagnosticSupport),
      service("Imágenes diagnósticas ionizantes", specialty("radiologia")),
      service("Imágenes diagnósticas no ionizantes", specialty("radiologia")),
      service("Diagnóstico vascular", diagnosticSupport),
      service("Gestión pretransfusional", diagnosticSupport),
      service("Servicio farmacéutico", diagnosticSupport),
      service("Medicina física y rehabilitación", specialty("medicina-fisica-y-rehabilitacion")),
      service("Fisioterapia", specialty("fisioterapia")),
      service("Terapia respiratoria", specialty("fisioterapia")),
    ],
  },
];

// A broken menu link must break the build, not the patient's navigation.
const publishedHrefs = new Set<string>([
  "/servicios/",
  "/servicios/programas/",
  ...allServices.map((entry) => entry.href),
]);

for (const area of serviceAreas) {
  for (const { label, href } of area.services) {
    const path = href.split("#")[0];
    if (!publishedHrefs.has(path)) {
      throw new Error(`Servicios por área › ${label}: destino inexistente ${href}`);
    }
  }
}
