// Institutional figures shared by the home page, Sobre nosotros, Nuestras proyecciones
// and Nueva infraestructura, so they never disagree.
// Official figures delivered by the clinic on 2026-12-14.

export type Stat = { value: string; label: string };

// Stable ids let consumers pick a figure without depending on its visible label.
export type CapacityId =
  "enabledBeds" | "adultWardBeds" | "pediatricBeds" | "icuBeds" | "erCubicles" | "operatingRooms";

export type CapacityStat = Stat & { id: CapacityId };

export const installedCapacity: CapacityStat[] = [
  { id: "enabledBeds", value: "107", label: "Camas habilitadas" },
  { id: "adultWardBeds", value: "60", label: "Camas de hospitalización adultos" },
  { id: "pediatricBeds", value: "7", label: "Camas de pediatría" },
  { id: "icuBeds", value: "14", label: "Camas UCI/UCIM adultos" },
  { id: "erCubicles", value: "38", label: "Cubículos de urgencias" },
  { id: "operatingRooms", value: "2", label: "Salas de cirugía" },
];

export const institutionStats: Stat[] = [
  { value: "107", label: "Camas habilitadas" },
  { value: "7", label: "Camas pediátricas" },
  { value: "+15", label: "Años de experiencia" },
  { value: "10", label: "Servicios de diagnóstico" },
];

export const expansionStats: Stat[] = [
  { value: "107", label: "Camas habilitadas hoy" },
  { value: "7.285 m²", label: "Parte nueva y en construcción" },
  { value: "12.537 m²", label: "Área total construida" },
  { value: "236", label: "Camas proyectadas" },
];

export const totalBeds = { current: 107, projected: 236 } as const;
