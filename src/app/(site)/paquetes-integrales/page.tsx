import type { Metadata } from "next";

import { PackagesIndexPage } from "@/features/packages";

export const metadata: Metadata = {
  title: "Paquetes integrales",
  description:
    "Portafolios de paquetes de salud de Clínica La Esperanza para cada etapa de la vida: compara los paquetes, consulta su precio y escríbenos por WhatsApp.",
  alternates: { canonical: "/paquetes-integrales/" },
};

export default function Page() {
  return <PackagesIndexPage />;
}
